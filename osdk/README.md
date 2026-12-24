<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-karute — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-karute-v1`
- **Display Name**: Karute Clinical Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `karuteIryoClinicalToRepositoryAnchor` -> `gov.RepositoryAnchor`, `karuteIryoClinicalToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PatientRecord` (PK: `entityId`) — A patient's longitudinal clinical identity and demographic profile used across電子カルテ andレセプト workflows.
- `SoapNote` (PK: `entityId`) — A structured SOAP-format clinical note (主訴, 現病歴, 既往歴, 生活歴, 家族歴, 身体所見, 検査所見, 診断, 処置計画) authored or validated by the clinical-practice bot.
- `PrescriptionOrder` (PK: `entityId`) — A prescription (rezept) issued by the clinical-practice bot, containing drug items, dosage, and dispensing instructions.
- `BillingClaim` (PK: `entityId`) — Aレセプト (medical fee claim) drafted by theレセプト bot, containing point calculations, drug fees, and copay arithmetic.
- `VitalSignRecord` (PK: `entityId`) — A set of vital signs (体温, 脈拍, 血圧, 呼吸数, 体重) recorded during a clinical encounter.
- `BotProfile` (PK: `entityId`) — A registered business-bot profile (e.g., clinical-practice-governor orレセプト) with its mission, capabilities, and governance constraints.
