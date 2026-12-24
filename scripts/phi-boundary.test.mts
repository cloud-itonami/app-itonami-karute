// Records stay in page memory. App code has no network call, storage or made-up data of its own:
// the only way out is the client runtime broker, to the one origin the descriptor declares (AWAI-4165).
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { test } from "node:test";

const root = resolve(import.meta.dirname, "..");
const APP_DIRS = ["src", "public", "packages"];
// The declared bot-status service, and the address Tauri uses inside the app to reach its own native side.
const ALLOWED_ORIGINS = ["https://bots.itonami.cloud", "http://ipc.localhost"];

const RULES: ReadonlyArray<readonly [string, RegExp]> = [
  ["network call", /\bfetch\b|XMLHttpRequest|WebSocket|WebTransport|EventSource|sendBeacon|RTCPeerConnection|importScripts/],
  ["storage", /localStorage|sessionStorage|indexedDB|document\.cookie|\bcaches\b/],
  ["made-up data", /\bmock\b/i],
];

export function problems(text: string): string[] {
  const found = RULES.filter(([, pattern]) => pattern.test(text)).map(([name]) => name);
  for (const [url] of text.matchAll(/\b(?:https?|wss?):\/\/[^\s"'`<>;)]+/g)) {
    if (!ALLOWED_ORIGINS.includes(new URL(url).origin)) found.push(`undeclared address ${url}`);
  }
  return found;
}

function appFiles(): string[] {
  return APP_DIRS.flatMap((dir) =>
    readdirSync(join(root, dir), { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && /\.(clj[cs]|html|[cm]?[jt]s|svelte)$/.test(entry.name))
      .map((entry) => join(entry.parentPath, entry.name)));
}

test("app code neither sends nor stores records on its own", () => {
  const files = appFiles();
  assert.ok(files.some((file) => file.endsWith("src/karute/app.cljs")), "the scan must see the app");
  for (const file of files) {
    assert.deepEqual(problems(readFileSync(file, "utf8")), [], file.slice(root.length + 1));
  }
});

test("the removed remote UI is not back", () => {
  assert.equal(existsSync(join(root, "appview")), false);
});

test("the scan catches what the removed client did", () => {
  assert.deepEqual(problems('await fetch("/xrpc/x")'), ["network call"]);
  assert.deepEqual(problems("navigator.sendBeacon(u, note)"), ["network call"]);
  assert.deepEqual(problems('localStorage.setItem("note", note)'), ["storage"]);
  assert.deepEqual(problems("// Mock fallback"), ["made-up data"]);
  assert.deepEqual(problems('"https://records.example/xrpc"'), ["undeclared address https://records.example/xrpc"]);
  assert.deepEqual(problems('"https://bots.itonami.cloud.example/v1"').length, 1);
  assert.deepEqual(problems('(def bots-origin "https://bots.itonami.cloud")'), []);
});
