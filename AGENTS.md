# Karute

Follow the workspace AGENTS.md, including the Kotoba end-user apps contract.

- The common domain is `.cljc` (`src/karute/domain.cljc`, `soap.cljc`, `rezept.cljc`), and the UI is CLJS through Squint with the pinned `@awai/ui`. Tauri v3 is a thin host. Do not fork the UI components or the consent logic.
- The earlier Svelte UI (`appview/`), which sent records to a remote API and showed made-up data when that failed, was removed (AWAI-4165). Do not bring it back. `scripts/phi-boundary.test.mts` fails if it returns, or if app code opens its own network connection or stores data.
- Every external request goes through the canonical client runtime broker with `each-operation` consent. Add a route only by declaring it in `karute.domain/operations`, and keep the CSP `connect-src` equal to `clientRuntimeConnectSrc` of the descriptor.
- PHI (SOAP text, claim lines, names, birth dates, insurer numbers) stays in page memory. Do not store it, put it in a URL, or send it.
- The only exception is the Murakumo summary draft. It hands the note to Murakumo on the same device through `awai_local_inference`, after Karute's own confirmation and Murakumo's native confirmation. Do not add a remote fallback or reuse that path for other data without its own consent and review.
- A feature that needs to move PHI any other way needs its own declared operation, consent and review.
- The claim arithmetic is a port of `cloud-itonami/iryo` at the revision named in `src/karute/rezept.cljc`. Change it only together with iryo, and keep the tests on iryo's expected values. Results are drafts and observations, never adjudication or submission.
- The bundled profiles are proposed and not in the canonical registry. Do not mark them registered until `com-junkawasaki/root` contains them, then copy the registry entry and record its revision.
- PHI stays out of Recents, screenshots and backups. `MainActivity` sets `FLAG_SECURE` in release builds (debug builds skip only that, inside exactly `if (!BuildConfig.DEBUG)`, so QA can take screenshots) and turns off the Recents screenshot. The manifest has `allowBackup="false"` and `data_extraction_rules.xml`, which excludes every domain. `gen/android` is committed; after any `tauri android init`, run `node scripts/android-hardening.mjs apply`. `npm test` and `build:android` fail if it is missing. Check a release APK with `node scripts/android-apk-check.mjs <apk> release`.
- Health stays fail-closed. Do not launch or reconfigure live bots from this repository.
- Keep source, build, device, distribution and live-operation evidence separate, and record unknowns as unknown.
