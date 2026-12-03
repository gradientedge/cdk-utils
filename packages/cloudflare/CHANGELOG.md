# @gradientedge/cdk-utils-cloudflare

## 2.31.1

### Patch Changes

- [#1258](https://github.com/gradientedge/cdk-utils/pull/1258) [`ff0e699`](https://github.com/gradientedge/cdk-utils/commit/ff0e699533d0dbe4afdc4b0a0833cc3bfe965c4d) Thanks [@jameswiltshire](https://github.com/jameswiltshire)! - fix: stage Workers static assets safely when several runs stage the same worker at once

## 2.31.0

### Minor Changes

- [#1256](https://github.com/gradientedge/cdk-utils/pull/1256) [`2867dd3`](https://github.com/gradientedge/cdk-utils/commit/2867dd3cb8f1e0fbf88250259e89aa2a83561d55) Thanks [@jameswiltshire](https://github.com/jameswiltshire)! - feat: forward Wrangler per-entrypoint cache and cross-version cache settings to Workers scripts

### Patch Changes

- [#1252](https://github.com/gradientedge/cdk-utils/pull/1252) [`cc059e1`](https://github.com/gradientedge/cdk-utils/commit/cc059e1eb2b85a5b94c13b203cea19de23a992b8) Thanks [@jameswiltshire](https://github.com/jameswiltshire)! - fix: don't upload the static asset _headers, _redirects and .assetsignore files as Workers assets

- [#1252](https://github.com/gradientedge/cdk-utils/pull/1252) [`9bc6d3f`](https://github.com/gradientedge/cdk-utils/commit/9bc6d3f7345c55ddb32778a65bb3be89626dc3fc) Thanks [@jameswiltshire](https://github.com/jameswiltshire)! - fix: don't upload Workers assets matching the patterns in .assetsignore

## 2.30.0

### Minor Changes

- [#1245](https://github.com/gradientedge/cdk-utils/pull/1245) [`0c70366`](https://github.com/gradientedge/cdk-utils/commit/0c703668839c64f2586deb35eb7ca190fa53421e) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - feat: bumping dependencies

### Patch Changes

- [#1247](https://github.com/gradientedge/cdk-utils/pull/1247) [`09891c6`](https://github.com/gradientedge/cdk-utils/commit/09891c68853590a901daaa0e886713452807c2ee) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - fix: forward static asset _headers and _redirects file contents to Pulumi Workers asset configuration
- Updated dependencies [[`0c70366`](https://github.com/gradientedge/cdk-utils/commit/0c703668839c64f2586deb35eb7ca190fa53421e)]:
  - @gradientedge/cdk-utils-common@2.13.0

## 2.29.2

### Patch Changes

- [#1243](https://github.com/gradientedge/cdk-utils/pull/1243) [`237aed6`](https://github.com/gradientedge/cdk-utils/commit/237aed6a778227e5dd4bad66a873f23699b040b7) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Translate the top-level Wrangler observability sampling rate to the Pulumi Worker configuration.

## 2.29.1

### Patch Changes

- [#1225](https://github.com/gradientedge/cdk-utils/pull/1225) [`63e1ba1`](https://github.com/gradientedge/cdk-utils/commit/63e1ba11d1aa8bab32c9d3e103a3938a9ccea187) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - Add reusable Worker asset path resolution, Wrangler base configuration translation, and opt-in workers.dev subdomain control to CloudflareWorkerSite.

## 2.29.0

### Minor Changes

- [`7505a0e`](https://github.com/gradientedge/cdk-utils/commit/7505a0e85fd1e0788755b191aa7adf5d58697e99) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

## 2.28.1

### Patch Changes

- [#1159](https://github.com/gradientedge/cdk-utils/pull/1159) [`c5a66e3`](https://github.com/gradientedge/cdk-utils/commit/c5a66e3355fda8f613442b296d4a730d011ecf44) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - feat: Cloudflare static add dependency between route and worker

## 2.28.0

### Minor Changes

- [#1149](https://github.com/gradientedge/cdk-utils/pull/1149) [`b8536e4`](https://github.com/gradientedge/cdk-utils/commit/b8536e4b1fa7dfe5f2fa0d7fb3f8b3d8b10a67a0) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`b8536e4`](https://github.com/gradientedge/cdk-utils/commit/b8536e4b1fa7dfe5f2fa0d7fb3f8b3d8b10a67a0)]:
  - @gradientedge/cdk-utils-common@2.12.0

## 2.27.0

### Minor Changes

- [#1136](https://github.com/gradientedge/cdk-utils/pull/1136) [`3b16420`](https://github.com/gradientedge/cdk-utils/commit/3b16420e938c204b0aeb502da377a33d7c32f110) Thanks [@hemalshah-gradientedge](https://github.com/hemalshah-gradientedge)! - feat: bump dependencies and default Azure Redis Enterprise publicNetworkAccess to Enabled

## 2.26.0

### Minor Changes

- [#1123](https://github.com/gradientedge/cdk-utils/pull/1123) [`2f9f226`](https://github.com/gradientedge/cdk-utils/commit/2f9f2262518e1e3f0742c5a52ff1a1f984c162cf) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

## 2.25.0

### Minor Changes

- [#1115](https://github.com/gradientedge/cdk-utils/pull/1115) [`1d9d8f5`](https://github.com/gradientedge/cdk-utils/commit/1d9d8f58c53c22d62c288393d0e61385500be78a) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

## 2.24.0

### Minor Changes

- [`9587062`](https://github.com/gradientedge/cdk-utils/commit/958706205176d6364faeac80cc745331018b251e) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

## 2.23.1

### Patch Changes

- [#1106](https://github.com/gradientedge/cdk-utils/pull/1106) [`593a13a`](https://github.com/gradientedge/cdk-utils/commit/593a13a331cc7bbb2496b69f81fe4b6cc4225143) Thanks [@despock](https://github.com/despock)! - fix: use lodash default import to fix ESM named-export crash

## 2.23.0

### Minor Changes

- [#1099](https://github.com/gradientedge/cdk-utils/pull/1099) [`0ad896e`](https://github.com/gradientedge/cdk-utils/commit/0ad896e40d749eb53843917ff759ae9a63a739e7) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

## 2.22.0

### Minor Changes

- [`14c0479`](https://github.com/gradientedge/cdk-utils/commit/14c0479245c7c37d64b7ed10c3c3c4316b1e49c5) Thanks [@despock](https://github.com/despock)! - feat: general improvements

### Patch Changes

- Updated dependencies [[`14c0479`](https://github.com/gradientedge/cdk-utils/commit/14c0479245c7c37d64b7ed10c3c3c4316b1e49c5)]:
  - @gradientedge/cdk-utils-common@2.11.0

## 2.21.0

### Minor Changes

- [#1089](https://github.com/gradientedge/cdk-utils/pull/1089) [`f04944e`](https://github.com/gradientedge/cdk-utils/commit/f04944e5c3c02d37d7fdf134eabf137dd107deaa) Thanks [@despock](https://github.com/despock)! - feat: making domainName optional for Azure

### Patch Changes

- Updated dependencies [[`f04944e`](https://github.com/gradientedge/cdk-utils/commit/f04944e5c3c02d37d7fdf134eabf137dd107deaa)]:
  - @gradientedge/cdk-utils-common@2.10.0

## 2.20.0

### Minor Changes

- [#1087](https://github.com/gradientedge/cdk-utils/pull/1087) [`55c8683`](https://github.com/gradientedge/cdk-utils/commit/55c8683e29513e6dbcb47be8b0d89831ded2f578) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

## 2.19.0

### Minor Changes

- [`36af4ce`](https://github.com/gradientedge/cdk-utils/commit/36af4ce7a11374ea096bf77d1153c909298c18b8) Thanks [@despock](https://github.com/despock)! - feat: bumping versions

## 2.18.0

### Minor Changes

- [#1070](https://github.com/gradientedge/cdk-utils/pull/1070) [`1671d18`](https://github.com/gradientedge/cdk-utils/commit/1671d1873f14d494864bfcf90a122242e9b65ef0) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`1671d18`](https://github.com/gradientedge/cdk-utils/commit/1671d1873f14d494864bfcf90a122242e9b65ef0)]:
  - @gradientedge/cdk-utils-common@2.9.0

## 2.17.0

### Minor Changes

- [`da5faec`](https://github.com/gradientedge/cdk-utils/commit/da5faec4f832daa7c0348d23acb6182bd35a6e7d) Thanks [@despock](https://github.com/despock)! - feat: removing pnpm catalog

### Patch Changes

- Updated dependencies [[`da5faec`](https://github.com/gradientedge/cdk-utils/commit/da5faec4f832daa7c0348d23acb6182bd35a6e7d)]:
  - @gradientedge/cdk-utils-common@2.8.0

## 2.16.0

### Minor Changes

- [`7cc8ead`](https://github.com/gradientedge/cdk-utils/commit/7cc8eadd7476b3a53f14bb287de1343dac963ce0) Thanks [@despock](https://github.com/despock)! - feat: adding support for stage env var

- [#1065](https://github.com/gradientedge/cdk-utils/pull/1065) [`27998eb`](https://github.com/gradientedge/cdk-utils/commit/27998ebc44b508cc1476d8ee11d4dc0285d48203) Thanks [@despock](https://github.com/despock)! - feat: bumping versions

### Patch Changes

- Updated dependencies [[`27998eb`](https://github.com/gradientedge/cdk-utils/commit/27998ebc44b508cc1476d8ee11d4dc0285d48203)]:
  - @gradientedge/cdk-utils-common@2.7.0

## 2.15.0

### Minor Changes

- [#1063](https://github.com/gradientedge/cdk-utils/pull/1063) [`5579912`](https://github.com/gradientedge/cdk-utils/commit/55799123bb1af682b7c0f0e299878bc4bc5973b5) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`5579912`](https://github.com/gradientedge/cdk-utils/commit/55799123bb1af682b7c0f0e299878bc4bc5973b5)]:
  - @gradientedge/cdk-utils-common@2.6.0

## 2.14.0

### Minor Changes

- [`631fe12`](https://github.com/gradientedge/cdk-utils/commit/631fe1232e278c045cbdfb634a7eed35d938ed73) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`631fe12`](https://github.com/gradientedge/cdk-utils/commit/631fe1232e278c045cbdfb634a7eed35d938ed73)]:
  - @gradientedge/cdk-utils-common@2.5.0

## 2.13.1

### Patch Changes

- [#1051](https://github.com/gradientedge/cdk-utils/pull/1051) [`da769dd`](https://github.com/gradientedge/cdk-utils/commit/da769dd4b319b7294a0b9ab9160e7887e26d0674) Thanks [@despock](https://github.com/despock)! - fix: using valid location instead of invalid location name in function dashboard

## 2.13.0

### Minor Changes

- [#1046](https://github.com/gradientedge/cdk-utils/pull/1046) [`098f3cc`](https://github.com/gradientedge/cdk-utils/commit/098f3ccd9e34c8cce530c0dc60390d8756b151aa) Thanks [@despock](https://github.com/despock)! - feat: add support for deep merging config

## 2.12.1

### Patch Changes

- Updated dependencies [[`9595484`](https://github.com/gradientedge/cdk-utils/commit/95954849ca553a92c01c8f2bc61900fd301639ad)]:
  - @gradientedge/cdk-utils-common@2.4.0

## 2.12.0

### Minor Changes

- [#1042](https://github.com/gradientedge/cdk-utils/pull/1042) [`8431596`](https://github.com/gradientedge/cdk-utils/commit/84315966b92664c015c61b5e02a9ca496467b5c7) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- [#1042](https://github.com/gradientedge/cdk-utils/pull/1042) [`fd843e5`](https://github.com/gradientedge/cdk-utils/commit/fd843e550a8166df409c51201a0363d55e25ddad) Thanks [@despock](https://github.com/despock)! - fix: interpolating outputs for resolution

## 2.11.0

### Minor Changes

- [`fd89e65`](https://github.com/gradientedge/cdk-utils/commit/fd89e65a03d1d1472cbbdb112a869d21a6d5b996) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

### Patch Changes

- Updated dependencies [[`fd89e65`](https://github.com/gradientedge/cdk-utils/commit/fd89e65a03d1d1472cbbdb112a869d21a6d5b996)]:
  - @gradientedge/cdk-utils-common@2.3.0

## 2.10.0

### Minor Changes

- [`c28bd8f`](https://github.com/gradientedge/cdk-utils/commit/c28bd8f3c936f9f3381499a5e1d41c1aa5c71296) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

## 2.9.0

### Minor Changes

- [`7b33922`](https://github.com/gradientedge/cdk-utils/commit/7b339227602f41cd2358ee52b2296e110cca8300) Thanks [@despock](https://github.com/despock)! - feat: adding support for Application Insights Workbook

## 2.8.1

### Patch Changes

- [`9b66242`](https://github.com/gradientedge/cdk-utils/commit/9b66242df61db053c0b52f71bd50982dd1c60cb3) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

- Updated dependencies [[`9b66242`](https://github.com/gradientedge/cdk-utils/commit/9b66242df61db053c0b52f71bd50982dd1c60cb3)]:
  - @gradientedge/cdk-utils-common@2.2.1

## 2.8.0

### Minor Changes

- [`0f4bc4f`](https://github.com/gradientedge/cdk-utils/commit/0f4bc4fa6796a58f62d5b9ce5ed819ede598aca1) Thanks [@despock](https://github.com/despock)! - feat: resolving cwd for cloudflare worker assets

## 2.7.0

### Minor Changes

- [`42cdbdf`](https://github.com/gradientedge/cdk-utils/commit/42cdbdfda98aa1f07caffc75cc9c4d9699aa47c0) Thanks [@despock](https://github.com/despock)! - feat: resolving zone output

## 2.6.0

### Minor Changes

- [`e98f1b8`](https://github.com/gradientedge/cdk-utils/commit/e98f1b8fdb8aaa565ecf8c7bcd6c73d4729d3c5f) Thanks [@despock](https://github.com/despock)! - docs: adding JSDocs

### Patch Changes

- Updated dependencies [[`e98f1b8`](https://github.com/gradientedge/cdk-utils/commit/e98f1b8fdb8aaa565ecf8c7bcd6c73d4729d3c5f)]:
  - @gradientedge/cdk-utils-common@2.2.0

## 2.5.0

### Minor Changes

- [`6e84d65`](https://github.com/gradientedge/cdk-utils/commit/6e84d6513f3d6b797ca09ead6b54c587fbbf533d) Thanks [@despock](https://github.com/despock)! - feat: added support multiple stack resolution and skipping blob formatting

## 2.4.0

### Minor Changes

- [`ab0cfe7`](https://github.com/gradientedge/cdk-utils/commit/ab0cfe72c2a3e1127c9f90a5f04ba689c788f24c) Thanks [@despock](https://github.com/despock)! - update to component resource prefixes

## 2.3.0

### Minor Changes

- [`a6fc13c`](https://github.com/gradientedge/cdk-utils/commit/a6fc13c913fa7c48e7fd91c7198fdec6ad9e7b09) Thanks [@despock](https://github.com/despock)! - switching to optional get instead of require

## 2.2.0

### Minor Changes

- [#982](https://github.com/gradientedge/cdk-utils/pull/982) [`f41c410`](https://github.com/gradientedge/cdk-utils/commit/f41c4102a57fc5d2752d1068db5eaa2521f53e34) Thanks [@despock](https://github.com/despock)! - adding stack resolver to common construct

## 2.1.0

### Minor Changes

- [#980](https://github.com/gradientedge/cdk-utils/pull/980) [`fc3cb9d`](https://github.com/gradientedge/cdk-utils/commit/fc3cb9d17244494e407c5c3313b5bdd966683bd1) Thanks [@despock](https://github.com/despock)! - bumping dependencies

### Patch Changes

- Updated dependencies [[`fc3cb9d`](https://github.com/gradientedge/cdk-utils/commit/fc3cb9d17244494e407c5c3313b5bdd966683bd1)]:
  - @gradientedge/cdk-utils-common@2.1.0

## 2.0.0

### Major Changes

- [`ec83082`](https://github.com/gradientedge/cdk-utils/commit/ec8308216d364948d822c1441cd215d8412c25c8) Thanks [@despock](https://github.com/despock)! - feat: testing root package bump

### Patch Changes

- Updated dependencies [[`ec83082`](https://github.com/gradientedge/cdk-utils/commit/ec8308216d364948d822c1441cd215d8412c25c8)]:
  - @gradientedge/cdk-utils-common@2.0.0

## 1.0.1

### Patch Changes

- [#971](https://github.com/gradientedge/cdk-utils/pull/971) [`b100aa7`](https://github.com/gradientedge/cdk-utils/commit/b100aa7f6a06985dba9d184e8c8f21b2db136745) Thanks [@despock](https://github.com/despock)! - feat: bumping dependencies

- Updated dependencies [[`b100aa7`](https://github.com/gradientedge/cdk-utils/commit/b100aa7f6a06985dba9d184e8c8f21b2db136745)]:
  - @gradientedge/cdk-utils-common@1.0.1
