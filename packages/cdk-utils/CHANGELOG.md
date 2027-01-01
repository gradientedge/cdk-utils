# @gradientedge/cdk-utils

## 11.67.2

### Patch Changes

- [#1276](https://github.com/gradientedge/cdk-utils/pull/1276) [`79d6256`](https://github.com/gradientedge/cdk-utils/commit/79d6256c8d56204c39f0f24715703f1157813fa1) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Deep-merge Azure DR context overlays using Lodash array-by-index semantics, and replace top-level locationConfig across primary and DR layers.
- Updated dependencies [[`79d6256`](https://github.com/gradientedge/cdk-utils/commit/79d6256c8d56204c39f0f24715703f1157813fa1)]:
  - @gradientedge/cdk-utils-azure@2.66.2

## 11.67.1

### Patch Changes

- Updated dependencies [[`ad9b198`](https://github.com/gradientedge/cdk-utils/commit/ad9b19895acedb6b39d2aac80a2d125cba339260)]:
  - @gradientedge/cdk-utils-azure@2.66.1

## 11.67.0

### Minor Changes

- [#1272](https://github.com/gradientedge/cdk-utils/pull/1272) [`56b87d9`](https://github.com/gradientedge/cdk-utils/commit/56b87d917f96f84cf44ec6c68d8b837997a928ba) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Add opt-in paired-primary stage-region context inheritance for DR deployments using a primary location or a location mapping.

- [#1272](https://github.com/gradientedge/cdk-utils/pull/1272) [`56b87d9`](https://github.com/gradientedge/cdk-utils/commit/56b87d917f96f84cf44ec6c68d8b837997a928ba) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Expose the resolved DR primary location on Azure stack props.

### Patch Changes

- Updated dependencies [[`56b87d9`](https://github.com/gradientedge/cdk-utils/commit/56b87d917f96f84cf44ec6c68d8b837997a928ba), [`56b87d9`](https://github.com/gradientedge/cdk-utils/commit/56b87d917f96f84cf44ec6c68d8b837997a928ba)]:
  - @gradientedge/cdk-utils-azure@2.66.0

## 11.66.0

### Minor Changes

- [#1270](https://github.com/gradientedge/cdk-utils/pull/1270) [`d7b874e`](https://github.com/gradientedge/cdk-utils/commit/d7b874e932d5a0de68c3f5ac6b371bcd46d125bc) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Add opt-in paired-primary stage-region context inheritance for DR deployments using a primary location or a location mapping.

### Patch Changes

- Updated dependencies [[`d7b874e`](https://github.com/gradientedge/cdk-utils/commit/d7b874e932d5a0de68c3f5ac6b371bcd46d125bc)]:
  - @gradientedge/cdk-utils-azure@2.65.0

## 11.65.0

### Minor Changes

- [#1267](https://github.com/gradientedge/cdk-utils/pull/1267) [`edf5a79`](https://github.com/gradientedge/cdk-utils/commit/edf5a7963f2e8a1df691ba0e4252e0b2f7b9f0ac) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Add DR deployment detection and generic DR configuration overlays for Azure stacks.

### Patch Changes

- Updated dependencies [[`edf5a79`](https://github.com/gradientedge/cdk-utils/commit/edf5a7963f2e8a1df691ba0e4252e0b2f7b9f0ac)]:
  - @gradientedge/cdk-utils-azure@2.64.0

## 11.64.2

### Patch Changes

- Updated dependencies [[`4991667`](https://github.com/gradientedge/cdk-utils/commit/49916675879dfaa8984b8f59f71274d9779ec074)]:
  - @gradientedge/cdk-utils-azure@2.63.2

## 11.64.1

### Patch Changes

- [#1258](https://github.com/gradientedge/cdk-utils/pull/1258) [`ff0e699`](https://github.com/gradientedge/cdk-utils/commit/ff0e699533d0dbe4afdc4b0a0833cc3bfe965c4d) Thanks [@jameswiltshire](https://github.com/jameswiltshire)! - fix: stage Workers static assets safely when several runs stage the same worker at once
- Updated dependencies [[`ff0e699`](https://github.com/gradientedge/cdk-utils/commit/ff0e699533d0dbe4afdc4b0a0833cc3bfe965c4d)]:
  - @gradientedge/cdk-utils-cloudflare@2.31.1

## 11.64.0

### Minor Changes

- [#1256](https://github.com/gradientedge/cdk-utils/pull/1256) [`2867dd3`](https://github.com/gradientedge/cdk-utils/commit/2867dd3cb8f1e0fbf88250259e89aa2a83561d55) Thanks [@jameswiltshire](https://github.com/jameswiltshire)! - feat: forward Wrangler per-entrypoint cache and cross-version cache settings to Workers scripts

### Patch Changes

- [#1252](https://github.com/gradientedge/cdk-utils/pull/1252) [`cc059e1`](https://github.com/gradientedge/cdk-utils/commit/cc059e1eb2b85a5b94c13b203cea19de23a992b8) Thanks [@jameswiltshire](https://github.com/jameswiltshire)! - fix: don't upload the static asset _headers, _redirects and .assetsignore files as Workers assets

- [#1252](https://github.com/gradientedge/cdk-utils/pull/1252) [`9bc6d3f`](https://github.com/gradientedge/cdk-utils/commit/9bc6d3f7345c55ddb32778a65bb3be89626dc3fc) Thanks [@jameswiltshire](https://github.com/jameswiltshire)! - fix: don't upload Workers assets matching the patterns in .assetsignore
- Updated dependencies [[`cc059e1`](https://github.com/gradientedge/cdk-utils/commit/cc059e1eb2b85a5b94c13b203cea19de23a992b8), [`9bc6d3f`](https://github.com/gradientedge/cdk-utils/commit/9bc6d3f7345c55ddb32778a65bb3be89626dc3fc), [`2867dd3`](https://github.com/gradientedge/cdk-utils/commit/2867dd3cb8f1e0fbf88250259e89aa2a83561d55)]:
  - @gradientedge/cdk-utils-cloudflare@2.31.0

## 11.63.19

### Patch Changes

- [#1254](https://github.com/gradientedge/cdk-utils/pull/1254) [`314a2d9`](https://github.com/gradientedge/cdk-utils/commit/314a2d9427c650d505d4574fa29962be17d1fb15) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Ignore storage account SKU changes after creation to avoid conflicting with Azure redundancy migrations.
- Updated dependencies [[`314a2d9`](https://github.com/gradientedge/cdk-utils/commit/314a2d9427c650d505d4574fa29962be17d1fb15)]:
  - @gradientedge/cdk-utils-azure@2.63.1

## 11.63.18

### Patch Changes

- Updated dependencies [[`0c70366`](https://github.com/gradientedge/cdk-utils/commit/0c703668839c64f2586deb35eb7ca190fa53421e), [`09891c6`](https://github.com/gradientedge/cdk-utils/commit/09891c68853590a901daaa0e886713452807c2ee)]:
  - @gradientedge/cdk-utils-aws@2.27.0
  - @gradientedge/cdk-utils-azure@2.63.0
  - @gradientedge/cdk-utils-cloudflare@2.30.0
  - @gradientedge/cdk-utils-common@2.13.0

## 11.63.17

### Patch Changes

- Updated dependencies [[`237aed6`](https://github.com/gradientedge/cdk-utils/commit/237aed6a778227e5dd4bad66a873f23699b040b7)]:
  - @gradientedge/cdk-utils-cloudflare@2.29.2

## 11.63.16

### Patch Changes

- [#1241](https://github.com/gradientedge/cdk-utils/pull/1241) [`2522136`](https://github.com/gradientedge/cdk-utils/commit/252213620ca599abdbe2fbb7d9ef0541d451e71b) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Add optional common property `commonAppServiceZoneRedundant` as the default `zoneRedundant` for Azure app service plans.

- [#1240](https://github.com/gradientedge/cdk-utils/pull/1240) [`bea66ce`](https://github.com/gradientedge/cdk-utils/commit/bea66ced4b9bb3f31b37b402510b789bbf9d76f9) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Mark Key Vault secret values as Pulumi secrets
- Updated dependencies [[`2522136`](https://github.com/gradientedge/cdk-utils/commit/252213620ca599abdbe2fbb7d9ef0541d451e71b), [`bea66ce`](https://github.com/gradientedge/cdk-utils/commit/bea66ced4b9bb3f31b37b402510b789bbf9d76f9)]:
  - @gradientedge/cdk-utils-azure@2.62.15

## 11.63.15

### Patch Changes

- [#1238](https://github.com/gradientedge/cdk-utils/pull/1238) [`c4a4f51`](https://github.com/gradientedge/cdk-utils/commit/c4a4f513a4728c3b2ea72f599a16accfe2efb43a) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Expose Defender and diagnostic setting resources as typed fields on function app and event handler constructs.
- Updated dependencies [[`c4a4f51`](https://github.com/gradientedge/cdk-utils/commit/c4a4f513a4728c3b2ea72f599a16accfe2efb43a)]:
  - @gradientedge/cdk-utils-azure@2.62.14

## 11.63.14

### Patch Changes

- Updated dependencies [[`15c03f7`](https://github.com/gradientedge/cdk-utils/commit/15c03f7e6444785a455aed9248ab15529290a02e), [`04bb5bf`](https://github.com/gradientedge/cdk-utils/commit/04bb5bfab5f4b239fc15b499a65839b70342a25c), [`09e7d22`](https://github.com/gradientedge/cdk-utils/commit/09e7d22e94d7706e3a867b2504ad08e481c65147)]:
  - @gradientedge/cdk-utils-azure@2.62.13

## 11.63.13

### Patch Changes

- Updated dependencies [[`fb52cdd`](https://github.com/gradientedge/cdk-utils/commit/fb52cdd3572b2527b26057e80b9c3cbfdb6a3f08)]:
  - @gradientedge/cdk-utils-azure@2.62.12

## 11.63.12

### Patch Changes

- Updated dependencies [[`79fd7b0`](https://github.com/gradientedge/cdk-utils/commit/79fd7b058e60d1da701cbb6ea4f5099df3626b31)]:
  - @gradientedge/cdk-utils-azure@2.62.11

## 11.63.11

### Patch Changes

- Updated dependencies [[`8175ddb`](https://github.com/gradientedge/cdk-utils/commit/8175ddb19a590bb29f0d946c75bcbe9bad7f9961)]:
  - @gradientedge/cdk-utils-azure@2.62.10

## 11.63.10

### Patch Changes

- Updated dependencies [[`63e1ba1`](https://github.com/gradientedge/cdk-utils/commit/63e1ba11d1aa8bab32c9d3e103a3938a9ccea187)]:
  - @gradientedge/cdk-utils-cloudflare@2.29.1

## 11.63.9

### Patch Changes

- Updated dependencies [[`881b7b3`](https://github.com/gradientedge/cdk-utils/commit/881b7b3f012596d08e9919403c1b6a42acd92a3d)]:
  - @gradientedge/cdk-utils-azure@2.62.9

## 11.63.8

### Patch Changes

- Updated dependencies [[`dcc6077`](https://github.com/gradientedge/cdk-utils/commit/dcc6077d86a7fc4af10f525de083e7be427943ba)]:
  - @gradientedge/cdk-utils-azure@2.62.8

## 11.63.7

### Patch Changes

- Updated dependencies [[`3cea538`](https://github.com/gradientedge/cdk-utils/commit/3cea538500fb756989a954e23f3e621241e2ff9f)]:
  - @gradientedge/cdk-utils-azure@2.62.7

## 11.63.6

### Patch Changes

- [#1215](https://github.com/gradientedge/cdk-utils/pull/1215) [`cc08b4e`](https://github.com/gradientedge/cdk-utils/commit/cc08b4ef301c5eb40a672f509a8126fe53adebfd) Thanks [@sathish-palanivelu](https://github.com/sathish-palanivelu)! - Grant `Manage` on the per-queue `listen-send` authorization rule created by `AzureEventHandler`. The Functions scale controller calls the Service Bus management API to derive queue-length metrics, which requires `Manage`/`EntityRead`; without it the host logged a 401 on every invocation and fell back to first-message-enqueued-time based scaling. The rule name is unchanged so the rights update in place without rotating the SAS keys behind `EVENT_INGEST_SERVICE_BUS`.
- Updated dependencies [[`cc08b4e`](https://github.com/gradientedge/cdk-utils/commit/cc08b4ef301c5eb40a672f509a8126fe53adebfd)]:
  - @gradientedge/cdk-utils-azure@2.62.6

## 11.63.5

### Patch Changes

- Updated dependencies [[`fe1d2e8`](https://github.com/gradientedge/cdk-utils/commit/fe1d2e8db0a907e167c7df551e55eae968952ee1)]:
  - @gradientedge/cdk-utils-azure@2.62.5

## 11.63.4

### Patch Changes

- Updated dependencies [[`7bbb3de`](https://github.com/gradientedge/cdk-utils/commit/7bbb3de95adf6621f650fa1c18a9948a8242e4d4)]:
  - @gradientedge/cdk-utils-azure@2.62.4

## 11.63.3

### Patch Changes

- Updated dependencies [[`33c209b`](https://github.com/gradientedge/cdk-utils/commit/33c209be2c8ec9256988b6eaa7231f40021a32cb), [`ce865a8`](https://github.com/gradientedge/cdk-utils/commit/ce865a85e902bbb9f6e647c8cb36c46cfc1f6a53), [`f473c01`](https://github.com/gradientedge/cdk-utils/commit/f473c0182f90571eeab8e6a0c7b26485b33bf29f)]:
  - @gradientedge/cdk-utils-azure@2.62.3

## 11.63.2

### Patch Changes

- Updated dependencies [[`5400da1`](https://github.com/gradientedge/cdk-utils/commit/5400da1d69fb16186f4ecb85afce2df81edac42b)]:
  - @gradientedge/cdk-utils-azure@2.62.2

## 11.63.1

### Patch Changes

- Updated dependencies [[`35454c6`](https://github.com/gradientedge/cdk-utils/commit/35454c6239141fb438cfbfe6067e4b5fbb160e53)]:
  - @gradientedge/cdk-utils-azure@2.62.1

## 11.63.0

### Minor Changes

- [#1197](https://github.com/gradientedge/cdk-utils/pull/1197) [`9f24ab5`](https://github.com/gradientedge/cdk-utils/commit/9f24ab5864d5459b011af26664d191f773b31ee4) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Add `AzureApiFunction.backendPolicyXmlContent` for custom API Management backend policy XML.

### Patch Changes

- Updated dependencies [[`9f24ab5`](https://github.com/gradientedge/cdk-utils/commit/9f24ab5864d5459b011af26664d191f773b31ee4)]:
  - @gradientedge/cdk-utils-azure@2.62.0

## 11.62.0

### Minor Changes

- [#1195](https://github.com/gradientedge/cdk-utils/pull/1195) [`2865687`](https://github.com/gradientedge/cdk-utils/commit/2865687db96137999ff58206b84b6f87da74b1a8) Thanks [@sathish-palanivelu](https://github.com/sathish-palanivelu)! - Add `AzureEventHandler.eventGridDiagnosticSettings` prop. When set, the `AzureEventHandler` construct configures diagnostic logging for its EventGrid topic to Log Analytics, following the same opt-in pattern as the construct's existing Service Bus diagnostic settings.

### Patch Changes

- Updated dependencies [[`2865687`](https://github.com/gradientedge/cdk-utils/commit/2865687db96137999ff58206b84b6f87da74b1a8)]:
  - @gradientedge/cdk-utils-azure@2.61.0

## 11.61.8

### Patch Changes

- Updated dependencies [[`72ec304`](https://github.com/gradientedge/cdk-utils/commit/72ec30482a549afdd086a9e348e362012970cc48)]:
  - @gradientedge/cdk-utils-azure@2.60.8

## 11.61.7

### Patch Changes

- Updated dependencies [[`9cff7f5`](https://github.com/gradientedge/cdk-utils/commit/9cff7f542d615bd0c64d5ceb46009fbea0974543)]:
  - @gradientedge/cdk-utils-azure@2.60.7

## 11.61.6

### Patch Changes

- Updated dependencies [[`7591892`](https://github.com/gradientedge/cdk-utils/commit/7591892e633d7fea93445c9862da06ac12c1c5e8)]:
  - @gradientedge/cdk-utils-azure@2.60.6

## 11.61.5

### Patch Changes

- [`0e83663`](https://github.com/gradientedge/cdk-utils/commit/0e8366320a7be9ea43ece9a3fbe285b38cd673d9) Thanks [@despock](https://github.com/despock)! - fix: keep the flex consumption function app rolling update strategy applied
- Updated dependencies [[`0e83663`](https://github.com/gradientedge/cdk-utils/commit/0e8366320a7be9ea43ece9a3fbe285b38cd673d9)]:
  - @gradientedge/cdk-utils-azure@2.60.5

## 11.61.4

### Patch Changes

- [`7990d8e`](https://github.com/gradientedge/cdk-utils/commit/7990d8ec7c6e79c7bcc0e144dc639ddc526fb50b) Thanks [@despock](https://github.com/despock)! - Pin the flex consumption function app minimum TLS version back to 1.2

- [`7990d8e`](https://github.com/gradientedge/cdk-utils/commit/7990d8ec7c6e79c7bcc0e144dc639ddc526fb50b) Thanks [@despock](https://github.com/despock)! - Pin the function app minimum TLS version back to 1.2
- Updated dependencies [[`7990d8e`](https://github.com/gradientedge/cdk-utils/commit/7990d8ec7c6e79c7bcc0e144dc639ddc526fb50b), [`7990d8e`](https://github.com/gradientedge/cdk-utils/commit/7990d8ec7c6e79c7bcc0e144dc639ddc526fb50b)]:
  - @gradientedge/cdk-utils-azure@2.60.4

## 11.61.3

### Patch Changes

- Updated dependencies [[`bd630c7`](https://github.com/gradientedge/cdk-utils/commit/bd630c749d1e3703b412d6a5cf6efdf86bdc5b2d)]:
  - @gradientedge/cdk-utils-azure@2.60.3

## 11.61.2

### Patch Changes

- [`563a7f5`](https://github.com/gradientedge/cdk-utils/commit/563a7f5db22b864910f16169a7d6a73f52b8deb8) Thanks [@despock](https://github.com/despock)! - fix: remove the Cosmos DB backup policy default, which the API rejects
- Updated dependencies [[`563a7f5`](https://github.com/gradientedge/cdk-utils/commit/563a7f5db22b864910f16169a7d6a73f52b8deb8)]:
  - @gradientedge/cdk-utils-azure@2.60.2

## 11.61.1

### Patch Changes

- [`e8a4049`](https://github.com/gradientedge/cdk-utils/commit/e8a4049141649d1abc4116fa302b677706fe9e7d) Thanks [@despock](https://github.com/despock)! - feat: default API Management named values to secret
- Updated dependencies [[`e8a4049`](https://github.com/gradientedge/cdk-utils/commit/e8a4049141649d1abc4116fa302b677706fe9e7d)]:
  - @gradientedge/cdk-utils-azure@2.60.1

## 11.61.0

### Minor Changes

- [`7505a0e`](https://github.com/gradientedge/cdk-utils/commit/7505a0e85fd1e0788755b191aa7adf5d58697e99) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: pin the managed Redis cluster minimum TLS version to 1.2

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: default the app service and function app FTPS state to FtpsOnly

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: disable remote debugging by default on app services and function apps

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: enforce the storage account and Event Grid topic minimum TLS versions

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: disable key based metadata write access on Cosmos DB accounts

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: enforce a Service Bus namespace minimum TLS version floor of 1.2

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: pin the Cosmos DB account minimum TLS version to 1.2

- [`82b7506`](https://github.com/gradientedge/cdk-utils/commit/82b750686e5f75d063656e0eb9b6db89dbb2b836) Thanks [@despock](https://github.com/despock)! - fix: pin the storage account minimum TLS version to 1.2, which is the highest the API accepts

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: pin the app service and function app minimum TLS version to 1.3

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: state a periodic backup policy on Cosmos DB accounts

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: raise the Service Bus and storage account TLS pins to 1.3

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: require HTTPS on storage accounts

- [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486) Thanks [@despock](https://github.com/despock)! - feat: enable HTTP/2 by default on app services and function apps
- Updated dependencies [[`7505a0e`](https://github.com/gradientedge/cdk-utils/commit/7505a0e85fd1e0788755b191aa7adf5d58697e99), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486), [`82b7506`](https://github.com/gradientedge/cdk-utils/commit/82b750686e5f75d063656e0eb9b6db89dbb2b836), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486), [`bc3da47`](https://github.com/gradientedge/cdk-utils/commit/bc3da47652a4ef4508543c7b37f31f781f62d486)]:
  - @gradientedge/cdk-utils-aws@2.26.0
  - @gradientedge/cdk-utils-azure@2.60.0
  - @gradientedge/cdk-utils-cloudflare@2.29.0

## 11.60.2

### Patch Changes

- Updated dependencies [[`b509195`](https://github.com/gradientedge/cdk-utils/commit/b509195dde2e5c75e7d77988a777ebcace173c44), [`3ac0235`](https://github.com/gradientedge/cdk-utils/commit/3ac023517951f876543d6016fb6505ca4392c407)]:
  - @gradientedge/cdk-utils-azure@2.59.2

## 11.60.1

### Patch Changes

- Updated dependencies [[`c5a66e3`](https://github.com/gradientedge/cdk-utils/commit/c5a66e3355fda8f613442b296d4a730d011ecf44), [`d0f4b65`](https://github.com/gradientedge/cdk-utils/commit/d0f4b659f2c8165f90549c147f4eea171e328e43)]:
  - @gradientedge/cdk-utils-cloudflare@2.28.1
  - @gradientedge/cdk-utils-azure@2.59.1

## 11.60.0

### Minor Changes

- [#1149](https://github.com/gradientedge/cdk-utils/pull/1149) [`b8536e4`](https://github.com/gradientedge/cdk-utils/commit/b8536e4b1fa7dfe5f2fa0d7fb3f8b3d8b10a67a0) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`e2848cb`](https://github.com/gradientedge/cdk-utils/commit/e2848cbfdd40685905a7f975a7e6aacc235a4507), [`b8536e4`](https://github.com/gradientedge/cdk-utils/commit/b8536e4b1fa7dfe5f2fa0d7fb3f8b3d8b10a67a0), [`6fca404`](https://github.com/gradientedge/cdk-utils/commit/6fca4046378966517cc54101027026f25632ba2f)]:
  - @gradientedge/cdk-utils-azure@2.59.0
  - @gradientedge/cdk-utils-cloudflare@2.28.0
  - @gradientedge/cdk-utils-common@2.12.0
  - @gradientedge/cdk-utils-aws@2.25.0

## 11.59.6

### Patch Changes

- Updated dependencies [[`9dbf49b`](https://github.com/gradientedge/cdk-utils/commit/9dbf49be8de54290e7904e3a362094d53c53ddd5)]:
  - @gradientedge/cdk-utils-azure@2.58.3

## 11.59.5

### Patch Changes

- Updated dependencies [[`7ed9fe5`](https://github.com/gradientedge/cdk-utils/commit/7ed9fe57fa2707addaaf0d215da6427dd9110af4)]:
  - @gradientedge/cdk-utils-azure@2.58.2

## 11.59.4

### Patch Changes

- Updated dependencies [[`d61ee6a`](https://github.com/gradientedge/cdk-utils/commit/d61ee6aae513946efe411798cf2c3e88a5a85344)]:
  - @gradientedge/cdk-utils-azure@2.58.1

## 11.59.3

### Patch Changes

- Updated dependencies [[`3b16420`](https://github.com/gradientedge/cdk-utils/commit/3b16420e938c204b0aeb502da377a33d7c32f110)]:
  - @gradientedge/cdk-utils-cloudflare@2.27.0
  - @gradientedge/cdk-utils-azure@2.58.0

## 11.59.2

### Patch Changes

- Updated dependencies [[`7b5e8d6`](https://github.com/gradientedge/cdk-utils/commit/7b5e8d6b5803a7c9f9cf025d6ccc2bd7fd4e4bb2)]:
  - @gradientedge/cdk-utils-azure@2.57.0

## 11.59.1

### Patch Changes

- Updated dependencies [[`6413c86`](https://github.com/gradientedge/cdk-utils/commit/6413c86ae91e1fc1391f4855043de9ead632431f)]:
  - @gradientedge/cdk-utils-azure@2.56.1

## 11.59.0

### Minor Changes

- [#1123](https://github.com/gradientedge/cdk-utils/pull/1123) [`2f9f226`](https://github.com/gradientedge/cdk-utils/commit/2f9f2262518e1e3f0742c5a52ff1a1f984c162cf) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`2f9f226`](https://github.com/gradientedge/cdk-utils/commit/2f9f2262518e1e3f0742c5a52ff1a1f984c162cf)]:
  - @gradientedge/cdk-utils-cloudflare@2.26.0
  - @gradientedge/cdk-utils-azure@2.56.0
  - @gradientedge/cdk-utils-aws@2.24.0

## 11.58.2

### Patch Changes

- Updated dependencies [[`000f29d`](https://github.com/gradientedge/cdk-utils/commit/000f29dae5ef2dd4f92240f300d79e2e7182bc65)]:
  - @gradientedge/cdk-utils-azure@2.55.1

## 11.58.1

### Patch Changes

- [`a5e96bf`](https://github.com/gradientedge/cdk-utils/commit/a5e96bf2fc3370ca9411e93824162286460829a2) Thanks [@despock](https://github.com/despock)! - fix(site-with-lambda-backend): attach Function URL to the real Alias resource

  `createSiteLambdaUrl` previously imported the alias-qualified function via
  `Function.fromFunctionAttributes(functionArn:aliasName)`. That is a CDK
  reference, not a real CFN resource, so `siteLambdaUrl.node.addDependency(lambdaFn)`
  was a no-op in the synthesised template and `AWS::Lambda::Url` was created in
  parallel with `AWS::Lambda::Alias`. On fresh-account first deploys the URL
  would fire before the alias existed and Lambda's control plane returned
  `Function does not exist (Status 404)`, cancelling the alias and rolling back
  the stack.

  Attach the URL directly to `lambdaFunction.lambdaAliases[aliasName]` — the
  real `Alias` instance the lambda services manager stashes on the function.
  CDK then emits a proper `DependsOn` between the URL and the Alias, closing
  the race.

- Updated dependencies [[`a5e96bf`](https://github.com/gradientedge/cdk-utils/commit/a5e96bf2fc3370ca9411e93824162286460829a2)]:
  - @gradientedge/cdk-utils-aws@2.23.1

## 11.58.0

### Minor Changes

- [#1115](https://github.com/gradientedge/cdk-utils/pull/1115) [`1d9d8f5`](https://github.com/gradientedge/cdk-utils/commit/1d9d8f58c53c22d62c288393d0e61385500be78a) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`1d9d8f5`](https://github.com/gradientedge/cdk-utils/commit/1d9d8f58c53c22d62c288393d0e61385500be78a)]:
  - @gradientedge/cdk-utils-cloudflare@2.25.0
  - @gradientedge/cdk-utils-azure@2.55.0
  - @gradientedge/cdk-utils-aws@2.23.0

## 11.57.0

### Minor Changes

- [#1110](https://github.com/gradientedge/cdk-utils/pull/1110) [`d650aa2`](https://github.com/gradientedge/cdk-utils/commit/d650aa2f0c65bf110888e1d6d8eb5444c488fb38) Thanks [@despock](https://github.com/despock)! - Add `ProvisionedConcurrencyProps.onVersion` flag. When `true`, provisioned concurrency and its auto-scaling target attach to the published function version (`function:<fn>:<version>`) instead of the alias (`function:<fn>:<aliasName>`).

  This avoids a deploy-wedging trap: when PC is on the alias, every CFN alias update that changes `FunctionVersion` triggers Lambda's built-in canary behaviour (CFN sets `RoutingConfig.AdditionalVersionWeights` to keep traffic on the old version until PC allocates on the new one). If the new version's init fails (`FUNCTION_ERROR_INIT_FAILURE`), the routing weights persist at 100% on old and every subsequent deploy fails with `Invalid alias configuration for Provisioned Concurrency`. With PC on the version instead, alias updates are atomic, no routing weights are ever set, and the wedge can't happen.

  Default is `false`; existing consumers are unaffected. Trade-off: ApplicationAutoScaling targets accumulate one per deploy (resource id embeds the version) — fine for normal cadence; regional soft limit is 2,500.

### Patch Changes

- Updated dependencies [[`d650aa2`](https://github.com/gradientedge/cdk-utils/commit/d650aa2f0c65bf110888e1d6d8eb5444c488fb38)]:
  - @gradientedge/cdk-utils-aws@2.22.0

## 11.56.0

### Minor Changes

- [`9587062`](https://github.com/gradientedge/cdk-utils/commit/958706205176d6364faeac80cc745331018b251e) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`9587062`](https://github.com/gradientedge/cdk-utils/commit/958706205176d6364faeac80cc745331018b251e)]:
  - @gradientedge/cdk-utils-cloudflare@2.24.0
  - @gradientedge/cdk-utils-azure@2.54.0
  - @gradientedge/cdk-utils-aws@2.21.0

## 11.55.2

### Patch Changes

- [#1106](https://github.com/gradientedge/cdk-utils/pull/1106) [`593a13a`](https://github.com/gradientedge/cdk-utils/commit/593a13a331cc7bbb2496b69f81fe4b6cc4225143) Thanks [@despock](https://github.com/despock)! - fix: use lodash default import to fix ESM named-export crash

- Updated dependencies [[`593a13a`](https://github.com/gradientedge/cdk-utils/commit/593a13a331cc7bbb2496b69f81fe4b6cc4225143)]:
  - @gradientedge/cdk-utils-cloudflare@2.23.1
  - @gradientedge/cdk-utils-azure@2.53.2
  - @gradientedge/cdk-utils-aws@2.20.1

## 11.55.1

### Patch Changes

- Updated dependencies [[`eb7fb50`](https://github.com/gradientedge/cdk-utils/commit/eb7fb50aa1b892de93618d41b747199b902ddfad)]:
  - @gradientedge/cdk-utils-azure@2.53.1

## 11.55.0

### Minor Changes

- [#1102](https://github.com/gradientedge/cdk-utils/pull/1102) [`4cb4eb5`](https://github.com/gradientedge/cdk-utils/commit/4cb4eb57f4cda05df4d1400899811ec7c0c7cb11) Thanks [@despock](https://github.com/despock)! - Expose created Lambda Aliases on the returned Function (new `FunctionWithAliases` type), and accept an `IBucket` for S3 server access logging (new optional `logBucket` on `S3BucketProps`).

  Both let downstream constructs work with the real L2 instances instead of re-importing by ARN/name — clearing the `UnclearLambdaEnvironment` warning (and silently-dropped `addPermission()` invokes) when wiring `LambdaIntegration` to an alias, and the `accessLogsPolicyNotAdded` warning when the caller owns the log destination bucket. `StaticSite` is updated to pass its just-created `siteLogBucket` through so consumers benefit without code changes.

### Patch Changes

- Updated dependencies [[`4cb4eb5`](https://github.com/gradientedge/cdk-utils/commit/4cb4eb57f4cda05df4d1400899811ec7c0c7cb11)]:
  - @gradientedge/cdk-utils-aws@2.20.0

## 11.54.0

### Minor Changes

- [#1099](https://github.com/gradientedge/cdk-utils/pull/1099) [`1a2109a`](https://github.com/gradientedge/cdk-utils/commit/1a2109ac8f10d78cec67fa9d6855f2a69ae00233) Thanks [@despock](https://github.com/despock)! - feat: adding geo-replication L1 support for service bus namespace

- [#1099](https://github.com/gradientedge/cdk-utils/pull/1099) [`0ad896e`](https://github.com/gradientedge/cdk-utils/commit/0ad896e40d749eb53843917ff759ae9a63a739e7) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`1a2109a`](https://github.com/gradientedge/cdk-utils/commit/1a2109ac8f10d78cec67fa9d6855f2a69ae00233), [`0ad896e`](https://github.com/gradientedge/cdk-utils/commit/0ad896e40d749eb53843917ff759ae9a63a739e7)]:
  - @gradientedge/cdk-utils-azure@2.53.0
  - @gradientedge/cdk-utils-cloudflare@2.23.0
  - @gradientedge/cdk-utils-aws@2.19.0

## 11.53.1

### Patch Changes

- Updated dependencies [[`1e17034`](https://github.com/gradientedge/cdk-utils/commit/1e1703426c6e932050aa85b891457f7cdef4271f)]:
  - @gradientedge/cdk-utils-azure@2.52.1

## 11.53.0

### Minor Changes

- [`14c0479`](https://github.com/gradientedge/cdk-utils/commit/14c0479245c7c37d64b7ed10c3c3c4316b1e49c5) Thanks [@despock](https://github.com/despock)! - feat: general improvements

### Patch Changes

- Updated dependencies [[`14c0479`](https://github.com/gradientedge/cdk-utils/commit/14c0479245c7c37d64b7ed10c3c3c4316b1e49c5)]:
  - @gradientedge/cdk-utils-aws@2.18.0
  - @gradientedge/cdk-utils-azure@2.52.0
  - @gradientedge/cdk-utils-cloudflare@2.22.0
  - @gradientedge/cdk-utils-common@2.11.0

## 11.52.0

### Minor Changes

- [#1089](https://github.com/gradientedge/cdk-utils/pull/1089) [`f04944e`](https://github.com/gradientedge/cdk-utils/commit/f04944e5c3c02d37d7fdf134eabf137dd107deaa) Thanks [@despock](https://github.com/despock)! - feat: making domainName optional for Azure

### Patch Changes

- Updated dependencies [[`f04944e`](https://github.com/gradientedge/cdk-utils/commit/f04944e5c3c02d37d7fdf134eabf137dd107deaa)]:
  - @gradientedge/cdk-utils-cloudflare@2.21.0
  - @gradientedge/cdk-utils-common@2.10.0
  - @gradientedge/cdk-utils-azure@2.51.0
  - @gradientedge/cdk-utils-aws@2.17.0

## 11.51.0

### Minor Changes

- [#1087](https://github.com/gradientedge/cdk-utils/pull/1087) [`55c8683`](https://github.com/gradientedge/cdk-utils/commit/55c8683e29513e6dbcb47be8b0d89831ded2f578) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

- [#1087](https://github.com/gradientedge/cdk-utils/pull/1087) [`d08147e`](https://github.com/gradientedge/cdk-utils/commit/d08147e3ce1f6dbe5458d5c9981d6fcfb9faad78) Thanks [@despock](https://github.com/despock)! - feat: remove deprecated flags

### Patch Changes

- Updated dependencies [[`55c8683`](https://github.com/gradientedge/cdk-utils/commit/55c8683e29513e6dbcb47be8b0d89831ded2f578), [`d08147e`](https://github.com/gradientedge/cdk-utils/commit/d08147e3ce1f6dbe5458d5c9981d6fcfb9faad78)]:
  - @gradientedge/cdk-utils-cloudflare@2.20.0
  - @gradientedge/cdk-utils-azure@2.50.0
  - @gradientedge/cdk-utils-aws@2.16.0

## 11.50.0

### Minor Changes

- [#1085](https://github.com/gradientedge/cdk-utils/pull/1085) [`0d5d242`](https://github.com/gradientedge/cdk-utils/commit/0d5d2423f4c97e1e4be39272ca5569cf73baece8) Thanks [@despock](https://github.com/despock)! - fix: remove dynamic authorizationRuleName

### Patch Changes

- [#1085](https://github.com/gradientedge/cdk-utils/pull/1085) [`c9de912`](https://github.com/gradientedge/cdk-utils/commit/c9de912f523ced455345b488942084f65e26a0b5) Thanks [@despock](https://github.com/despock)! - fix(event-handler): per-queue Service Bus authorization rule name now uses the literal `listen-send` instead of `${this.id}-listen-send`, avoiding Azure's 50-character `authorizationRuleName` cap on long stack ids. The rule is scoped to the queue (`…/queues/<queue>/authorizationRules/listen-send`) so a fixed name is unambiguous. Pulumi resource id is unchanged so state is stable.

- Updated dependencies [[`c9de912`](https://github.com/gradientedge/cdk-utils/commit/c9de912f523ced455345b488942084f65e26a0b5), [`0d5d242`](https://github.com/gradientedge/cdk-utils/commit/0d5d2423f4c97e1e4be39272ca5569cf73baece8)]:
  - @gradientedge/cdk-utils-azure@2.49.0

## 11.49.0

### Minor Changes

- [#1083](https://github.com/gradientedge/cdk-utils/pull/1083) [`a65174f`](https://github.com/gradientedge/cdk-utils/commit/a65174fdd76b9cce585e0bfc44e56d9498edd418) Thanks [@despock](https://github.com/despock)! - feat: support existing Service Bus namespace with owned queue in event-handler

### Patch Changes

- Updated dependencies [[`a65174f`](https://github.com/gradientedge/cdk-utils/commit/a65174fdd76b9cce585e0bfc44e56d9498edd418)]:
  - @gradientedge/cdk-utils-azure@2.48.0

## 11.48.2

### Patch Changes

- Updated dependencies [[`c3fda51`](https://github.com/gradientedge/cdk-utils/commit/c3fda515685e8f4f51025a27b8fa568bb3bb4a53)]:
  - @gradientedge/cdk-utils-azure@2.47.0

## 11.48.1

### Patch Changes

- Updated dependencies [[`92bf304`](https://github.com/gradientedge/cdk-utils/commit/92bf304fe45cd4b4611ca6e073a52200dcf06f9c), [`92bf304`](https://github.com/gradientedge/cdk-utils/commit/92bf304fe45cd4b4611ca6e073a52200dcf06f9c)]:
  - @gradientedge/cdk-utils-azure@2.46.1

## 11.48.0

### Minor Changes

- [`36af4ce`](https://github.com/gradientedge/cdk-utils/commit/36af4ce7a11374ea096bf77d1153c909298c18b8) Thanks [@despock](https://github.com/despock)! - feat: bumping versions

### Patch Changes

- Updated dependencies [[`36af4ce`](https://github.com/gradientedge/cdk-utils/commit/36af4ce7a11374ea096bf77d1153c909298c18b8)]:
  - @gradientedge/cdk-utils-cloudflare@2.19.0
  - @gradientedge/cdk-utils-azure@2.46.0
  - @gradientedge/cdk-utils-aws@2.15.0

## 11.47.1

### Patch Changes

- Updated dependencies [[`4be4c63`](https://github.com/gradientedge/cdk-utils/commit/4be4c631c60d097fbe70b5ce86fa976b01f3c906)]:
  - @gradientedge/cdk-utils-azure@2.45.1

## 11.47.0

### Minor Changes

- [#1072](https://github.com/gradientedge/cdk-utils/pull/1072) [`7a7eb9c`](https://github.com/gradientedge/cdk-utils/commit/7a7eb9c7d561d772d33b6f9061ad4ce2dde006ce) Thanks [@despock](https://github.com/despock)! - feat: adding support in Azure for Node24 runtime

### Patch Changes

- Updated dependencies [[`7a7eb9c`](https://github.com/gradientedge/cdk-utils/commit/7a7eb9c7d561d772d33b6f9061ad4ce2dde006ce)]:
  - @gradientedge/cdk-utils-azure@2.45.0

## 11.46.0

### Minor Changes

- [#1070](https://github.com/gradientedge/cdk-utils/pull/1070) [`1671d18`](https://github.com/gradientedge/cdk-utils/commit/1671d1873f14d494864bfcf90a122242e9b65ef0) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`1671d18`](https://github.com/gradientedge/cdk-utils/commit/1671d1873f14d494864bfcf90a122242e9b65ef0)]:
  - @gradientedge/cdk-utils-cloudflare@2.18.0
  - @gradientedge/cdk-utils-aws@2.14.0
  - @gradientedge/cdk-utils-azure@2.44.0
  - @gradientedge/cdk-utils-common@2.9.0

## 11.45.0

### Minor Changes

- [`da5faec`](https://github.com/gradientedge/cdk-utils/commit/da5faec4f832daa7c0348d23acb6182bd35a6e7d) Thanks [@despock](https://github.com/despock)! - feat: removing pnpm catalog

- [#1067](https://github.com/gradientedge/cdk-utils/pull/1067) [`b09141a`](https://github.com/gradientedge/cdk-utils/commit/b09141a28629461f43c282cb678fa7d7e3420d0f) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`da5faec`](https://github.com/gradientedge/cdk-utils/commit/da5faec4f832daa7c0348d23acb6182bd35a6e7d), [`b09141a`](https://github.com/gradientedge/cdk-utils/commit/b09141a28629461f43c282cb678fa7d7e3420d0f)]:
  - @gradientedge/cdk-utils-cloudflare@2.17.0
  - @gradientedge/cdk-utils-common@2.8.0
  - @gradientedge/cdk-utils-azure@2.43.0
  - @gradientedge/cdk-utils-aws@2.13.0

## 11.44.0

### Minor Changes

- [`7cc8ead`](https://github.com/gradientedge/cdk-utils/commit/7cc8eadd7476b3a53f14bb287de1343dac963ce0) Thanks [@despock](https://github.com/despock)! - feat: adding support for stage env var

- [#1065](https://github.com/gradientedge/cdk-utils/pull/1065) [`27998eb`](https://github.com/gradientedge/cdk-utils/commit/27998ebc44b508cc1476d8ee11d4dc0285d48203) Thanks [@despock](https://github.com/despock)! - feat: bumping versions

### Patch Changes

- Updated dependencies [[`7cc8ead`](https://github.com/gradientedge/cdk-utils/commit/7cc8eadd7476b3a53f14bb287de1343dac963ce0), [`27998eb`](https://github.com/gradientedge/cdk-utils/commit/27998ebc44b508cc1476d8ee11d4dc0285d48203)]:
  - @gradientedge/cdk-utils-cloudflare@2.16.0
  - @gradientedge/cdk-utils-azure@2.42.0
  - @gradientedge/cdk-utils-aws@2.12.0
  - @gradientedge/cdk-utils-common@2.7.0

## 11.43.0

### Minor Changes

- [#1063](https://github.com/gradientedge/cdk-utils/pull/1063) [`5579912`](https://github.com/gradientedge/cdk-utils/commit/55799123bb1af682b7c0f0e299878bc4bc5973b5) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`5579912`](https://github.com/gradientedge/cdk-utils/commit/55799123bb1af682b7c0f0e299878bc4bc5973b5)]:
  - @gradientedge/cdk-utils-cloudflare@2.15.0
  - @gradientedge/cdk-utils-common@2.6.0
  - @gradientedge/cdk-utils-azure@2.41.0
  - @gradientedge/cdk-utils-aws@2.11.0

## 11.42.0

### Minor Changes

- [#1056](https://github.com/gradientedge/cdk-utils/pull/1056) [`527c099`](https://github.com/gradientedge/cdk-utils/commit/527c09991aa8ec37e83d28b3e980ecaeee37346a) Thanks [@despock](https://github.com/despock)! - feat: adding support for azure location env var

### Patch Changes

- Updated dependencies [[`527c099`](https://github.com/gradientedge/cdk-utils/commit/527c09991aa8ec37e83d28b3e980ecaeee37346a)]:
  - @gradientedge/cdk-utils-azure@2.40.0

## 11.41.0

### Minor Changes

- [#1054](https://github.com/gradientedge/cdk-utils/pull/1054) [`f69c20a`](https://github.com/gradientedge/cdk-utils/commit/f69c20aa449395eada2a0331299344eed19db4e3) Thanks [@despock](https://github.com/despock)! - fix: using valid connection strings format

### Patch Changes

- Updated dependencies [[`f69c20a`](https://github.com/gradientedge/cdk-utils/commit/f69c20aa449395eada2a0331299344eed19db4e3)]:
  - @gradientedge/cdk-utils-azure@2.39.0

## 11.40.0

### Minor Changes

- [`cc0e7bd`](https://github.com/gradientedge/cdk-utils/commit/cc0e7bddc6cd977a8d64798963d33acf2c7a0a9e) Thanks [@despock](https://github.com/despock)! - feat: adding dynamic peroperty to ARM deployment to force change

- [`631fe12`](https://github.com/gradientedge/cdk-utils/commit/631fe1232e278c045cbdfb634a7eed35d938ed73) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`cc0e7bd`](https://github.com/gradientedge/cdk-utils/commit/cc0e7bddc6cd977a8d64798963d33acf2c7a0a9e), [`631fe12`](https://github.com/gradientedge/cdk-utils/commit/631fe1232e278c045cbdfb634a7eed35d938ed73)]:
  - @gradientedge/cdk-utils-azure@2.38.0
  - @gradientedge/cdk-utils-aws@2.10.0
  - @gradientedge/cdk-utils-cloudflare@2.14.0
  - @gradientedge/cdk-utils-common@2.5.0

## 11.39.3

### Patch Changes

- [#1051](https://github.com/gradientedge/cdk-utils/pull/1051) [`da769dd`](https://github.com/gradientedge/cdk-utils/commit/da769dd4b319b7294a0b9ab9160e7887e26d0674) Thanks [@despock](https://github.com/despock)! - fix: using valid location instead of invalid location name in function dashboard

- Updated dependencies [[`da769dd`](https://github.com/gradientedge/cdk-utils/commit/da769dd4b319b7294a0b9ab9160e7887e26d0674)]:
  - @gradientedge/cdk-utils-cloudflare@2.13.1
  - @gradientedge/cdk-utils-azure@2.37.3
  - @gradientedge/cdk-utils-aws@2.9.1

## 11.39.2

### Patch Changes

- [`757ce88`](https://github.com/gradientedge/cdk-utils/commit/757ce88c9a62ad2d9a524c9e02cb90fccc4ce181) Thanks [@despock](https://github.com/despock)! - fix: initialise API policy in construct

- Updated dependencies [[`757ce88`](https://github.com/gradientedge/cdk-utils/commit/757ce88c9a62ad2d9a524c9e02cb90fccc4ce181)]:
  - @gradientedge/cdk-utils-azure@2.37.2

## 11.39.1

### Patch Changes

- [`d36cc4e`](https://github.com/gradientedge/cdk-utils/commit/d36cc4ee52cde77c8b14a894c9d53affa10149db) Thanks [@despock](https://github.com/despock)! - fix: initialise API policy in construct

- Updated dependencies [[`d36cc4e`](https://github.com/gradientedge/cdk-utils/commit/d36cc4ee52cde77c8b14a894c9d53affa10149db)]:
  - @gradientedge/cdk-utils-azure@2.37.1

## 11.39.0

### Minor Changes

- [#1046](https://github.com/gradientedge/cdk-utils/pull/1046) [`098f3cc`](https://github.com/gradientedge/cdk-utils/commit/098f3ccd9e34c8cce530c0dc60390d8756b151aa) Thanks [@despock](https://github.com/despock)! - feat: add support for deep merging config

### Patch Changes

- Updated dependencies [[`098f3cc`](https://github.com/gradientedge/cdk-utils/commit/098f3ccd9e34c8cce530c0dc60390d8756b151aa)]:
  - @gradientedge/cdk-utils-cloudflare@2.13.0
  - @gradientedge/cdk-utils-azure@2.37.0
  - @gradientedge/cdk-utils-aws@2.9.0

## 11.38.0

### Minor Changes

- [#1044](https://github.com/gradientedge/cdk-utils/pull/1044) [`9595484`](https://github.com/gradientedge/cdk-utils/commit/95954849ca553a92c01c8f2bc61900fd301639ad) Thanks [@despock](https://github.com/despock)! - feat: feat: add region and stage-region configuration layers for AWS and Azure

### Patch Changes

- Updated dependencies [[`9595484`](https://github.com/gradientedge/cdk-utils/commit/95954849ca553a92c01c8f2bc61900fd301639ad)]:
  - @gradientedge/cdk-utils-common@2.4.0
  - @gradientedge/cdk-utils-azure@2.36.0
  - @gradientedge/cdk-utils-aws@2.8.0
  - @gradientedge/cdk-utils-cloudflare@2.12.1

## 11.37.0

### Minor Changes

- [#1042](https://github.com/gradientedge/cdk-utils/pull/1042) [`8431596`](https://github.com/gradientedge/cdk-utils/commit/84315966b92664c015c61b5e02a9ca496467b5c7) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- [#1042](https://github.com/gradientedge/cdk-utils/pull/1042) [`fd843e5`](https://github.com/gradientedge/cdk-utils/commit/fd843e550a8166df409c51201a0363d55e25ddad) Thanks [@despock](https://github.com/despock)! - fix: interpolating outputs for resolution

- Updated dependencies [[`fd843e5`](https://github.com/gradientedge/cdk-utils/commit/fd843e550a8166df409c51201a0363d55e25ddad), [`8431596`](https://github.com/gradientedge/cdk-utils/commit/84315966b92664c015c61b5e02a9ca496467b5c7)]:
  - @gradientedge/cdk-utils-cloudflare@2.12.0
  - @gradientedge/cdk-utils-azure@2.35.0
  - @gradientedge/cdk-utils-aws@2.7.0

## 11.36.0

### Minor Changes

- [`fd89e65`](https://github.com/gradientedge/cdk-utils/commit/fd89e65a03d1d1472cbbdb112a869d21a6d5b996) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`fd89e65`](https://github.com/gradientedge/cdk-utils/commit/fd89e65a03d1d1472cbbdb112a869d21a6d5b996)]:
  - @gradientedge/cdk-utils-cloudflare@2.11.0
  - @gradientedge/cdk-utils-common@2.3.0
  - @gradientedge/cdk-utils-azure@2.34.0
  - @gradientedge/cdk-utils-aws@2.6.0

## 11.35.0

### Minor Changes

- [`531bb45`](https://github.com/gradientedge/cdk-utils/commit/531bb458cce928b876b2d06254c897a46c017c01) Thanks [@despock](https://github.com/despock)! - feat: exposing role assignments provisioned in constructs

### Patch Changes

- Updated dependencies [[`531bb45`](https://github.com/gradientedge/cdk-utils/commit/531bb458cce928b876b2d06254c897a46c017c01)]:
  - @gradientedge/cdk-utils-azure@2.33.0

## 11.34.0

### Minor Changes

- [`c28bd8f`](https://github.com/gradientedge/cdk-utils/commit/c28bd8f3c936f9f3381499a5e1d41c1aa5c71296) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`c28bd8f`](https://github.com/gradientedge/cdk-utils/commit/c28bd8f3c936f9f3381499a5e1d41c1aa5c71296)]:
  - @gradientedge/cdk-utils-cloudflare@2.10.0
  - @gradientedge/cdk-utils-azure@2.32.0

## 11.33.0

### Minor Changes

- [`87ca958`](https://github.com/gradientedge/cdk-utils/commit/87ca958e9bb09bed0ce85abc66b7606c1fd3ce28) Thanks [@despock](https://github.com/despock)! - feat: use provisioned storage account name instead of reformatting

### Patch Changes

- Updated dependencies [[`87ca958`](https://github.com/gradientedge/cdk-utils/commit/87ca958e9bb09bed0ce85abc66b7606c1fd3ce28)]:
  - @gradientedge/cdk-utils-azure@2.31.0

## 11.32.0

### Minor Changes

- [`7b33922`](https://github.com/gradientedge/cdk-utils/commit/7b339227602f41cd2358ee52b2296e110cca8300) Thanks [@despock](https://github.com/despock)! - feat: adding support for Application Insights Workbook

### Patch Changes

- Updated dependencies [[`7b33922`](https://github.com/gradientedge/cdk-utils/commit/7b339227602f41cd2358ee52b2296e110cca8300)]:
  - @gradientedge/cdk-utils-cloudflare@2.9.0
  - @gradientedge/cdk-utils-azure@2.30.0
  - @gradientedge/cdk-utils-aws@2.5.0

## 11.31.1

### Patch Changes

- [`9b66242`](https://github.com/gradientedge/cdk-utils/commit/9b66242df61db053c0b52f71bd50982dd1c60cb3) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

- Updated dependencies [[`9b66242`](https://github.com/gradientedge/cdk-utils/commit/9b66242df61db053c0b52f71bd50982dd1c60cb3)]:
  - @gradientedge/cdk-utils-aws@2.4.1
  - @gradientedge/cdk-utils-azure@2.29.1
  - @gradientedge/cdk-utils-cloudflare@2.8.1
  - @gradientedge/cdk-utils-common@2.2.1

## 11.31.0

### Minor Changes

- [`0f4bc4f`](https://github.com/gradientedge/cdk-utils/commit/0f4bc4fa6796a58f62d5b9ce5ed819ede598aca1) Thanks [@despock](https://github.com/despock)! - feat: resolving cwd for cloudflare worker assets

### Patch Changes

- Updated dependencies [[`0f4bc4f`](https://github.com/gradientedge/cdk-utils/commit/0f4bc4fa6796a58f62d5b9ce5ed819ede598aca1)]:
  - @gradientedge/cdk-utils-cloudflare@2.8.0

## 11.30.0

### Minor Changes

- [`e4c818e`](https://github.com/gradientedge/cdk-utils/commit/e4c818eef3d9feba4d94220e2112a3d6612c29f6) Thanks [@despock](https://github.com/despock)! - feat: adding defaults to web app resources

- [`42cdbdf`](https://github.com/gradientedge/cdk-utils/commit/42cdbdfda98aa1f07caffc75cc9c4d9699aa47c0) Thanks [@despock](https://github.com/despock)! - feat: resolving zone output

### Patch Changes

- Updated dependencies [[`e4c818e`](https://github.com/gradientedge/cdk-utils/commit/e4c818eef3d9feba4d94220e2112a3d6612c29f6), [`42cdbdf`](https://github.com/gradientedge/cdk-utils/commit/42cdbdfda98aa1f07caffc75cc9c4d9699aa47c0)]:
  - @gradientedge/cdk-utils-azure@2.29.0
  - @gradientedge/cdk-utils-cloudflare@2.7.0

## 11.29.0

### Minor Changes

- [`e98f1b8`](https://github.com/gradientedge/cdk-utils/commit/e98f1b8fdb8aaa565ecf8c7bcd6c73d4729d3c5f) Thanks [@despock](https://github.com/despock)! - docs: adding JSDocs

- [`83535fb`](https://github.com/gradientedge/cdk-utils/commit/83535fb00a1e64e94cbf2a8bdfaf13354c9de306) Thanks [@despock](https://github.com/despock)! - feat: bumping versions

### Patch Changes

- Updated dependencies [[`e98f1b8`](https://github.com/gradientedge/cdk-utils/commit/e98f1b8fdb8aaa565ecf8c7bcd6c73d4729d3c5f), [`83535fb`](https://github.com/gradientedge/cdk-utils/commit/83535fb00a1e64e94cbf2a8bdfaf13354c9de306)]:
  - @gradientedge/cdk-utils-cloudflare@2.6.0
  - @gradientedge/cdk-utils-common@2.2.0
  - @gradientedge/cdk-utils-azure@2.28.0
  - @gradientedge/cdk-utils-aws@2.4.0

## 11.28.0

### Minor Changes

- [`06a5ea0`](https://github.com/gradientedge/cdk-utils/commit/06a5ea041acf0da6dc5083c10892a6f436e1fe1e) Thanks [@despock](https://github.com/despock)! - fix: resolving secret before populating

### Patch Changes

- Updated dependencies [[`06a5ea0`](https://github.com/gradientedge/cdk-utils/commit/06a5ea041acf0da6dc5083c10892a6f436e1fe1e)]:
  - @gradientedge/cdk-utils-azure@2.27.0

## 11.27.0

### Minor Changes

- [`9123a9b`](https://github.com/gradientedge/cdk-utils/commit/9123a9b590f662db76c5c31484a7d99b373de79f) Thanks [@despock](https://github.com/despock)! - feat: update to otel env vars

### Patch Changes

- Updated dependencies [[`9123a9b`](https://github.com/gradientedge/cdk-utils/commit/9123a9b590f662db76c5c31484a7d99b373de79f)]:
  - @gradientedge/cdk-utils-azure@2.26.0

## 11.26.0

### Minor Changes

- [`6e84d65`](https://github.com/gradientedge/cdk-utils/commit/6e84d6513f3d6b797ca09ead6b54c587fbbf533d) Thanks [@despock](https://github.com/despock)! - feat: added support multiple stack resolution and skipping blob formatting

### Patch Changes

- Updated dependencies [[`6e84d65`](https://github.com/gradientedge/cdk-utils/commit/6e84d6513f3d6b797ca09ead6b54c587fbbf533d)]:
  - @gradientedge/cdk-utils-cloudflare@2.5.0
  - @gradientedge/cdk-utils-azure@2.25.0
  - @gradientedge/cdk-utils-aws@2.3.0

## 11.25.0

### Minor Changes

- [#1019](https://github.com/gradientedge/cdk-utils/pull/1019) [`d732bf2`](https://github.com/gradientedge/cdk-utils/commit/d732bf2e079191d13b1edf7207eaf9fc7508865c) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`d732bf2`](https://github.com/gradientedge/cdk-utils/commit/d732bf2e079191d13b1edf7207eaf9fc7508865c)]:
  - @gradientedge/cdk-utils-azure@2.24.0
  - @gradientedge/cdk-utils-aws@2.2.0

## 11.24.0

### Minor Changes

- [`25749b4`](https://github.com/gradientedge/cdk-utils/commit/25749b4de52e7c8ba02a88498f9d965dadc5d4c6) Thanks [@despock](https://github.com/despock)! - feat: adding retries on namespace lookups, sanitising webapp deployments

### Patch Changes

- Updated dependencies [[`25749b4`](https://github.com/gradientedge/cdk-utils/commit/25749b4de52e7c8ba02a88498f9d965dadc5d4c6)]:
  - @gradientedge/cdk-utils-azure@2.23.0

## 11.23.0

### Minor Changes

- [`27abdf8`](https://github.com/gradientedge/cdk-utils/commit/27abdf86dc7a9ab593a9a654ee7425b92e51ec06) Thanks [@despock](https://github.com/despock)! - feat: optimising function deployment

- [`27abdf8`](https://github.com/gradientedge/cdk-utils/commit/27abdf86dc7a9ab593a9a654ee7425b92e51ec06) Thanks [@despock](https://github.com/despock)! - feat: sanitising deployment id to be deterministic id

### Patch Changes

- Updated dependencies [[`27abdf8`](https://github.com/gradientedge/cdk-utils/commit/27abdf86dc7a9ab593a9a654ee7425b92e51ec06), [`27abdf8`](https://github.com/gradientedge/cdk-utils/commit/27abdf86dc7a9ab593a9a654ee7425b92e51ec06)]:
  - @gradientedge/cdk-utils-azure@2.22.0

## 11.22.0

### Minor Changes

- [`39c870c`](https://github.com/gradientedge/cdk-utils/commit/39c870c8027cc26924fc587203a5b10a5393f4fb) Thanks [@despock](https://github.com/despock)! - feat: applying sensible defaults

- [`1503a55`](https://github.com/gradientedge/cdk-utils/commit/1503a55607a09478263987d16982d5c912b6ab4d) Thanks [@despock](https://github.com/despock)! - fix: shortening deployment name and dependency

### Patch Changes

- Updated dependencies [[`39c870c`](https://github.com/gradientedge/cdk-utils/commit/39c870c8027cc26924fc587203a5b10a5393f4fb), [`1503a55`](https://github.com/gradientedge/cdk-utils/commit/1503a55607a09478263987d16982d5c912b6ab4d)]:
  - @gradientedge/cdk-utils-azure@2.21.0

## 11.21.0

### Minor Changes

- [`d2313b1`](https://github.com/gradientedge/cdk-utils/commit/d2313b1518521a35d4ee205bb5fd0c840c6997b2) Thanks [@despock](https://github.com/despock)! - feat: resolve roleDefinitionId from subscription

- [`8a9602d`](https://github.com/gradientedge/cdk-utils/commit/8a9602d819d683da435edebcb270a06a43851b24) Thanks [@despock](https://github.com/despock)! - feat: excluding apim resources which do not support tags

- [`ef08018`](https://github.com/gradientedge/cdk-utils/commit/ef080181236f185652e296975f3368308097125c) Thanks [@despock](https://github.com/despock)! - feat: adding sensible defaults

### Patch Changes

- Updated dependencies [[`d2313b1`](https://github.com/gradientedge/cdk-utils/commit/d2313b1518521a35d4ee205bb5fd0c840c6997b2), [`8a9602d`](https://github.com/gradientedge/cdk-utils/commit/8a9602d819d683da435edebcb270a06a43851b24), [`ef08018`](https://github.com/gradientedge/cdk-utils/commit/ef080181236f185652e296975f3368308097125c)]:
  - @gradientedge/cdk-utils-azure@2.20.0

## 11.20.0

### Minor Changes

- [`7dfe391`](https://github.com/gradientedge/cdk-utils/commit/7dfe391857e9899dd520999ef27c826c2d561c51) Thanks [@despock](https://github.com/despock)! - feat: preserving parent stacks output prior to register

### Patch Changes

- Updated dependencies [[`7dfe391`](https://github.com/gradientedge/cdk-utils/commit/7dfe391857e9899dd520999ef27c826c2d561c51)]:
  - @gradientedge/cdk-utils-azure@2.19.0

## 11.19.0

### Minor Changes

- [`330ea2d`](https://github.com/gradientedge/cdk-utils/commit/330ea2da9c6e7f2737be9d7cb95ca0c2c9bd83d0) Thanks [@despock](https://github.com/despock)! - feat: including validate-jwt policy for APIs

### Patch Changes

- Updated dependencies [[`330ea2d`](https://github.com/gradientedge/cdk-utils/commit/330ea2da9c6e7f2737be9d7cb95ca0c2c9bd83d0)]:
  - @gradientedge/cdk-utils-azure@2.18.0

## 11.18.0

### Minor Changes

- [`4feda2b`](https://github.com/gradientedge/cdk-utils/commit/4feda2b4011e9a09f88d99320777cd7319553ba6) Thanks [@despock](https://github.com/despock)! - feat: adding stack resolver and output helpers

- [`2acedb1`](https://github.com/gradientedge/cdk-utils/commit/2acedb1466e865774c7e9c37687e0e978af7313d) Thanks [@despock](https://github.com/despock)! - feat: resolving priority of resource group name

### Patch Changes

- Updated dependencies [[`4feda2b`](https://github.com/gradientedge/cdk-utils/commit/4feda2b4011e9a09f88d99320777cd7319553ba6), [`2acedb1`](https://github.com/gradientedge/cdk-utils/commit/2acedb1466e865774c7e9c37687e0e978af7313d)]:
  - @gradientedge/cdk-utils-azure@2.17.0

## 11.17.0

### Minor Changes

- [`5ee21bc`](https://github.com/gradientedge/cdk-utils/commit/5ee21bc75cfc73831a8c25e8ae1c9cf38866fd42) Thanks [@despock](https://github.com/despock)! - feat: resolving priority of resource group name

### Patch Changes

- Updated dependencies [[`5ee21bc`](https://github.com/gradientedge/cdk-utils/commit/5ee21bc75cfc73831a8c25e8ae1c9cf38866fd42)]:
  - @gradientedge/cdk-utils-azure@2.16.0

## 11.16.0

### Minor Changes

- [`f742b15`](https://github.com/gradientedge/cdk-utils/commit/f742b151bcab65a8787782d00b1e8fc92a1bd47c) Thanks [@despock](https://github.com/despock)! - feat: setting resource group name in props after creation

### Patch Changes

- Updated dependencies [[`f742b15`](https://github.com/gradientedge/cdk-utils/commit/f742b151bcab65a8787782d00b1e8fc92a1bd47c)]:
  - @gradientedge/cdk-utils-azure@2.15.0

## 11.15.0

### Minor Changes

- [`f688860`](https://github.com/gradientedge/cdk-utils/commit/f688860fa0a57bb5c72c010d6b328616564325f4) Thanks [@despock](https://github.com/despock)! - feat: adding resolved stack references to exclusion list

### Patch Changes

- Updated dependencies [[`f688860`](https://github.com/gradientedge/cdk-utils/commit/f688860fa0a57bb5c72c010d6b328616564325f4)]:
  - @gradientedge/cdk-utils-azure@2.14.0

## 11.14.0

### Minor Changes

- [#1000](https://github.com/gradientedge/cdk-utils/pull/1000) [`854828e`](https://github.com/gradientedge/cdk-utils/commit/854828e9f1c68b62429398387068e44dfb020d9c) Thanks [@despock](https://github.com/despock)! - feat: switching to azure managed redis

### Patch Changes

- Updated dependencies [[`854828e`](https://github.com/gradientedge/cdk-utils/commit/854828e9f1c68b62429398387068e44dfb020d9c)]:
  - @gradientedge/cdk-utils-azure@2.13.0

## 11.13.1

### Patch Changes

- [`9eac92a`](https://github.com/gradientedge/cdk-utils/commit/9eac92a3a6dacb6bc7f332710d2212bf3dd44953) Thanks [@despock](https://github.com/despock)! - fix: initialising site

- Updated dependencies [[`9eac92a`](https://github.com/gradientedge/cdk-utils/commit/9eac92a3a6dacb6bc7f332710d2212bf3dd44953)]:
  - @gradientedge/cdk-utils-azure@2.12.1

## 11.13.0

### Minor Changes

- [`2aaa2ba`](https://github.com/gradientedge/cdk-utils/commit/2aaa2bac6eb7ddcd4d996a4beaf049170900f6fa) Thanks [@despock](https://github.com/despock)! - bumping dependencies

### Patch Changes

- [`6c946fe`](https://github.com/gradientedge/cdk-utils/commit/6c946fe35d6e837aba102c0f43cc8199edc4dbe4) Thanks [@despock](https://github.com/despock)! - fix: invalid dependsOn resource

- Updated dependencies [[`2aaa2ba`](https://github.com/gradientedge/cdk-utils/commit/2aaa2bac6eb7ddcd4d996a4beaf049170900f6fa), [`6c946fe`](https://github.com/gradientedge/cdk-utils/commit/6c946fe35d6e837aba102c0f43cc8199edc4dbe4)]:
  - @gradientedge/cdk-utils-azure@2.12.0

## 11.12.1

### Patch Changes

- [`ff9a8f9`](https://github.com/gradientedge/cdk-utils/commit/ff9a8f9630cc4566b651904a490fcaf7471a27ed) Thanks [@despock](https://github.com/despock)! - hardening optional properties usage

- Updated dependencies [[`ff9a8f9`](https://github.com/gradientedge/cdk-utils/commit/ff9a8f9630cc4566b651904a490fcaf7471a27ed)]:
  - @gradientedge/cdk-utils-azure@2.11.1

## 11.12.0

### Minor Changes

- [#995](https://github.com/gradientedge/cdk-utils/pull/995) [`20708f6`](https://github.com/gradientedge/cdk-utils/commit/20708f62aecd52d12fd6dbac8110007f1e011a48) Thanks [@despock](https://github.com/despock)! - updated entry criteria for event handler resources

### Patch Changes

- Updated dependencies [[`20708f6`](https://github.com/gradientedge/cdk-utils/commit/20708f62aecd52d12fd6dbac8110007f1e011a48)]:
  - @gradientedge/cdk-utils-azure@2.11.0

## 11.11.0

### Minor Changes

- [`a3a7fec`](https://github.com/gradientedge/cdk-utils/commit/a3a7fec09144fb5d6a0a2b44d656ac3acaa7bc20) Thanks [@despock](https://github.com/despock)! - adding default resolution for resource group name

### Patch Changes

- Updated dependencies [[`a3a7fec`](https://github.com/gradientedge/cdk-utils/commit/a3a7fec09144fb5d6a0a2b44d656ac3acaa7bc20)]:
  - @gradientedge/cdk-utils-azure@2.10.0

## 11.10.0

### Minor Changes

- [#992](https://github.com/gradientedge/cdk-utils/pull/992) [`a136ae6`](https://github.com/gradientedge/cdk-utils/commit/a136ae6bd388b3b77e8d95d9b064d7a574b62316) Thanks [@despock](https://github.com/despock)! - adding support for event handler dashboard variables

### Patch Changes

- Updated dependencies [[`a136ae6`](https://github.com/gradientedge/cdk-utils/commit/a136ae6bd388b3b77e8d95d9b064d7a574b62316)]:
  - @gradientedge/cdk-utils-azure@2.9.0

## 11.9.0

### Minor Changes

- [#990](https://github.com/gradientedge/cdk-utils/pull/990) [`ee85cee`](https://github.com/gradientedge/cdk-utils/commit/ee85ceed1156a0a5b3e6253a267b2939cff8850f) Thanks [@despock](https://github.com/despock)! - adding support for event handler with existing service bus

### Patch Changes

- Updated dependencies [[`ee85cee`](https://github.com/gradientedge/cdk-utils/commit/ee85ceed1156a0a5b3e6253a267b2939cff8850f)]:
  - @gradientedge/cdk-utils-azure@2.8.0

## 11.8.0

### Minor Changes

- [`7305763`](https://github.com/gradientedge/cdk-utils/commit/7305763881de7ede02fc973028f36d5a89c54b3d) Thanks [@despock](https://github.com/despock)! - resolving invalid stackName references

### Patch Changes

- Updated dependencies [[`7305763`](https://github.com/gradientedge/cdk-utils/commit/7305763881de7ede02fc973028f36d5a89c54b3d)]:
  - @gradientedge/cdk-utils-azure@2.7.0

## 11.7.0

### Minor Changes

- [`0bd17e3`](https://github.com/gradientedge/cdk-utils/commit/0bd17e37b3df392150f977d83a4250d00812639b) Thanks [@despock](https://github.com/despock)! - adding support for i/o wrap/unwrap

### Patch Changes

- Updated dependencies [[`0bd17e3`](https://github.com/gradientedge/cdk-utils/commit/0bd17e37b3df392150f977d83a4250d00812639b)]:
  - @gradientedge/cdk-utils-azure@2.6.0

## 11.6.0

### Minor Changes

- [`114da3a`](https://github.com/gradientedge/cdk-utils/commit/114da3adb6576d57035077c7b9d9a463e6fb9887) Thanks [@despock](https://github.com/despock)! - making common workspace optional

### Patch Changes

- Updated dependencies [[`114da3a`](https://github.com/gradientedge/cdk-utils/commit/114da3adb6576d57035077c7b9d9a463e6fb9887)]:
  - @gradientedge/cdk-utils-azure@2.5.0

## 11.5.0

### Minor Changes

- [`ab0cfe7`](https://github.com/gradientedge/cdk-utils/commit/ab0cfe72c2a3e1127c9f90a5f04ba689c788f24c) Thanks [@despock](https://github.com/despock)! - update to component resource prefixes

### Patch Changes

- Updated dependencies [[`ab0cfe7`](https://github.com/gradientedge/cdk-utils/commit/ab0cfe72c2a3e1127c9f90a5f04ba689c788f24c)]:
  - @gradientedge/cdk-utils-cloudflare@2.4.0
  - @gradientedge/cdk-utils-azure@2.4.0

## 11.4.0

### Minor Changes

- [`a6fc13c`](https://github.com/gradientedge/cdk-utils/commit/a6fc13c913fa7c48e7fd91c7198fdec6ad9e7b09) Thanks [@despock](https://github.com/despock)! - switching to optional get instead of require

### Patch Changes

- Updated dependencies [[`a6fc13c`](https://github.com/gradientedge/cdk-utils/commit/a6fc13c913fa7c48e7fd91c7198fdec6ad9e7b09)]:
  - @gradientedge/cdk-utils-cloudflare@2.3.0
  - @gradientedge/cdk-utils-azure@2.3.0

## 11.3.0

### Minor Changes

- [`35a0776`](https://github.com/gradientedge/cdk-utils/commit/35a0776dad5b08cd63a90fffa8bbb162a6ad593a) Thanks [@despock](https://github.com/despock)! - converting nodeOptions to be optional

### Patch Changes

- Updated dependencies [[`35a0776`](https://github.com/gradientedge/cdk-utils/commit/35a0776dad5b08cd63a90fffa8bbb162a6ad593a)]:
  - @gradientedge/cdk-utils-azure@2.2.0

## 11.2.0

### Minor Changes

- [#982](https://github.com/gradientedge/cdk-utils/pull/982) [`f41c410`](https://github.com/gradientedge/cdk-utils/commit/f41c4102a57fc5d2752d1068db5eaa2521f53e34) Thanks [@despock](https://github.com/despock)! - adding stack resolver to common construct

### Patch Changes

- Updated dependencies [[`f41c410`](https://github.com/gradientedge/cdk-utils/commit/f41c4102a57fc5d2752d1068db5eaa2521f53e34)]:
  - @gradientedge/cdk-utils-cloudflare@2.2.0

## 11.1.0

### Minor Changes

- [#980](https://github.com/gradientedge/cdk-utils/pull/980) [`fc3cb9d`](https://github.com/gradientedge/cdk-utils/commit/fc3cb9d17244494e407c5c3313b5bdd966683bd1) Thanks [@despock](https://github.com/despock)! - bumping dependencies

### Patch Changes

- Updated dependencies [[`fc3cb9d`](https://github.com/gradientedge/cdk-utils/commit/fc3cb9d17244494e407c5c3313b5bdd966683bd1)]:
  - @gradientedge/cdk-utils-cloudflare@2.1.0
  - @gradientedge/cdk-utils-common@2.1.0
  - @gradientedge/cdk-utils-azure@2.1.0
  - @gradientedge/cdk-utils-aws@2.1.0

## 11.0.0

### Major Changes

- [`ec83082`](https://github.com/gradientedge/cdk-utils/commit/ec8308216d364948d822c1441cd215d8412c25c8) Thanks [@despock](https://github.com/despock)! - feat: testing root package bump

### Patch Changes

- Updated dependencies [[`ec83082`](https://github.com/gradientedge/cdk-utils/commit/ec8308216d364948d822c1441cd215d8412c25c8)]:
  - @gradientedge/cdk-utils-aws@2.0.0
  - @gradientedge/cdk-utils-azure@2.0.0
  - @gradientedge/cdk-utils-cloudflare@2.0.0
  - @gradientedge/cdk-utils-common@2.0.0
