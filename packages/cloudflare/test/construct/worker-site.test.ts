import fs from 'fs'
import os from 'os'
import * as path from 'path'
import { fileURLToPath } from 'url'

import { GetZoneResult, Zone } from '@pulumi/cloudflare'
import * as pulumi from '@pulumi/pulumi'
import { Output } from '@pulumi/pulumi'
import { vi } from 'vitest'
import { CloudflareWorkerSite, CloudflareWorkerSiteProps, CommonCloudflareStack } from '../../src/index.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const sampleHtmlPath = path.relative(
  path.resolve(process.cwd(), '..'),
  path.resolve(__dirname, '../common/sample.html')
)

/** The asset directory set on a worker script by `translateWorkersBaseConfig`. */
function uploadedAssetsDirectory(script: CloudflareWorkerSiteProps['siteWorkerScript']): string {
  return (script.assets as unknown as { directory: string }).directory
}

/** Lists the files under a directory as sorted relative paths with forward slashes. */
function listFiles(directory: string): string[] {
  return fs
    .readdirSync(directory, { recursive: true, encoding: 'utf8' })
    .filter(file => fs.statSync(path.join(directory, file)).isFile())
    .map(file => file.split(path.sep).join('/'))
    .sort()
}

interface TestCloudflareStackProps extends CloudflareWorkerSiteProps {
  testAttribute?: string
}

const testStackProps: any = {
  accountId: '123456789012',
  domainName: 'gradientedge.io',
  extraContexts: [
    'packages/cloudflare/test/common/config/dummy.json',
    'packages/cloudflare/test/common/config/rule-set.json',
    'packages/cloudflare/test/common/config/worker.json',
    'packages/cloudflare/test/common/config/zone.json',
  ],
  features: {},
  name: 'test-common-stack',
  skipStageForARecords: false,
  stage: 'dev',
  stageContextPath: 'packages/cloudflare/test/common/env',
}

class TestCommonCloudflareStack extends CommonCloudflareStack {
  declare props: TestCloudflareStackProps
  declare construct: TestCommonConstruct

  constructor(name: string, props: TestCloudflareStackProps) {
    super(name, testStackProps)
    this.construct = new TestCommonConstruct(props.name, this.props)
  }

  protected determineConstructProps(props: TestCloudflareStackProps) {
    return {
      ...super.determineConstructProps(props),
      siteWorkerAsset: sampleHtmlPath,
      siteSubDomain: `test.app`,
    }
  }
}

class TestExistingZoneCloudflareStack extends CommonCloudflareStack {
  declare props: TestCloudflareStackProps
  declare construct: TestExistingZoneConstruct

  constructor(name: string, props: TestCloudflareStackProps) {
    super(name, testStackProps)
    this.construct = new TestExistingZoneConstruct(props.name, this.props)
  }

  protected determineConstructProps(props: TestCloudflareStackProps) {
    return {
      ...super.determineConstructProps(props),
      siteWorkerAsset: sampleHtmlPath,
      siteSubDomain: `test.app`,
      useExistingZone: true,
    }
  }
}

class TestNoRuleSetCloudflareStack extends CommonCloudflareStack {
  declare props: TestCloudflareStackProps
  declare construct: TestNoRuleSetConstruct

  constructor(name: string, props: TestCloudflareStackProps) {
    super(name, testStackProps)
    this.construct = new TestNoRuleSetConstruct(props.name, this.props)
  }

  protected determineConstructProps(props: TestCloudflareStackProps) {
    return {
      ...super.determineConstructProps(props),
      siteWorkerAsset: sampleHtmlPath,
      siteSubDomain: `test.app`,
      siteRuleSet: undefined,
      siteZoneSetting: undefined,
    }
  }
}

class TestInvalidCommonCloudflareStack extends CommonCloudflareStack {
  declare props: TestCloudflareStackProps

  constructor(name: string, props: TestCloudflareStackProps) {
    super(name, testStackProps)
    this.construct = new TestCommonConstruct(props.name, this.props)
  }

  protected determineConstructProps(props: TestCloudflareStackProps) {
    return {
      ...super.determineConstructProps(props),
      siteWorkerDomain: undefined,
    }
  }
}

class TestCommonConstruct extends CloudflareWorkerSite {
  declare props: TestCloudflareStackProps

  constructor(name: string, props: TestCloudflareStackProps) {
    super(name, props)
    this.initResources()
  }

  public testResolveWorkerAssetPath() {
    this.resolveWorkerAssetPath()
  }

  public testTranslateWorkersBaseConfig() {
    this.translateWorkersBaseConfig()
  }
}

class TestExistingZoneConstruct extends CloudflareWorkerSite {
  declare props: TestCloudflareStackProps

  constructor(name: string, props: TestCloudflareStackProps) {
    super(name, props)
    this.initResources()
  }
}

class TestNoRuleSetConstruct extends CloudflareWorkerSite {
  declare props: TestCloudflareStackProps

  constructor(name: string, props: TestCloudflareStackProps) {
    super(name, props)
    this.initResources()
  }
}

pulumi.runtime.setAllConfig({
  'project:stage': testStackProps.stage,
  'project:stageContextPath': testStackProps.stageContextPath,
  'project:extraContexts': JSON.stringify(testStackProps.extraContexts),
  'project:secretsProvider': 'none',
})

pulumi.runtime.setMocks({
  newResource: (args: pulumi.runtime.MockResourceArgs) => {
    return {
      id: `${args.name}-id`,
      state: args.inputs,
    }
  },
  call: (args: pulumi.runtime.MockCallArgs) => {
    if (args.token.includes('getZone'))
      return {
        ...args.inputs,
        id: 'mock-zone-id',
        zoneId: 'mock-zone-id',
        name: args.inputs?.filter?.name ?? 'mock-zone',
      }
    return args.inputs
  },
})

let stack = new TestCommonCloudflareStack('test-stack', testStackProps)

describe('TestCloudflareWorkerSite', () => {
  test('handles mis-configurations as expected', () => {
    expect(() => new TestInvalidCommonCloudflareStack('test-stack', testStackProps)).toThrow()
  })

  test('only creates a workers.dev subdomain when configured', async () => {
    expect(stack.construct.siteWorkerSubdomain).toBeUndefined()
    const worker = new TestCommonConstruct('test-subdomain-worker', {
      ...stack.construct.props,
      siteWorkerSubdomain: {
        accountId: 'test-account',
        scriptName: 'test-script-dev',
        enabled: false,
        previewsEnabled: false,
      },
    })
    const accountId = worker.siteWorkerSubdomain.accountId as Output<string> & {
      promise: (withUnknowns?: boolean) => Promise<string>
    }
    const scriptName = worker.siteWorkerSubdomain.scriptName as Output<string> & {
      promise: (withUnknowns?: boolean) => Promise<string>
    }
    const enabled = worker.siteWorkerSubdomain.enabled as Output<boolean> & {
      promise: (withUnknowns?: boolean) => Promise<boolean>
    }
    const previewsEnabled = worker.siteWorkerSubdomain.previewsEnabled as Output<boolean> & {
      promise: (withUnknowns?: boolean) => Promise<boolean>
    }
    expect(await accountId.promise(true)).toBe('123456789012')
    expect(await scriptName.promise(true)).toBe('test-script-dev')
    expect(await enabled.promise(true)).toBe(false)
    expect(await previewsEnabled.promise(true)).toBe(false)
  })

  test('resolves the Worker asset from a dist working directory', () => {
    const originalAsset = stack.construct.props.siteWorkerAsset
    const workingDirectory = process.cwd()
    const expectedAsset = path.relative(workingDirectory, path.resolve(workingDirectory, '..', originalAsset))
    const cwd = vi.spyOn(process, 'cwd').mockReturnValue(path.join(workingDirectory, 'dist'))
    try {
      stack.construct.testResolveWorkerAssetPath()
      expect(stack.construct.props.siteWorkerAsset).toEqual(expectedAsset)
    } finally {
      cwd.mockRestore()
      stack.construct.props.siteWorkerAsset = originalAsset
    }
  })

  test('translates a base Wrangler JSONC config', () => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-config-'))
    const originalScript = stack.construct.props.siteWorkerScript
    const originalBindings = stack.construct.workerPlainTextBindingEnvironmentVariables
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      '{ // Worker base config\n "main": "worker.js", "compatibility_date": "2026-04-19", "vars": {"HELLO": "world"}, "assets": {"directory": "./public", "binding": "ASSETS", "not_found_handling": "404-page"} }'
    )
    try {
      stack.construct.props.siteWranglerConfig = configDirectory
      stack.construct.testTranslateWorkersBaseConfig()
      expect(stack.construct.props.siteWorkerScript.mainModule).toEqual('worker.js')
      expect(stack.construct.props.siteWorkerScript.compatibilityDate).toEqual('2026-04-19')
      const assets = stack.construct.props.siteWorkerScript.assets as { directory?: string } | undefined
      expect(assets?.directory).toEqual(path.join(configDirectory, 'public'))
      expect(stack.construct.workerPlainTextBindingEnvironmentVariables).toEqual([
        { name: 'HELLO', text: 'world', type: 'plain_text' },
        { name: 'ASSETS', type: 'assets' },
      ])
    } finally {
      stack.construct.props.siteWranglerConfig = undefined
      stack.construct.props.siteWorkerScript = originalScript
      stack.construct.workerPlainTextBindingEnvironmentVariables = originalBindings
      fs.rmSync(configDirectory, { recursive: true, force: true })
    }
  })

  test.each([
    { headers: undefined, redirects: undefined },
    { headers: '/static/*\n  Cache-Control: public, max-age=14400, s-maxage=86400\n', redirects: undefined },
    { headers: undefined, redirects: '/old /new 301\n' },
    { headers: '/icon.svg\n  Cache-Control: public, max-age=14400\n', redirects: '/old /new 302\n' },
    { headers: '', redirects: '' },
  ])('passes asset rule file contents to the Worker resource: %j', async ({ headers, redirects }) => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-asset-rules-'))
    const assetsDirectory = path.join(configDirectory, 'public')
    fs.mkdirSync(assetsDirectory)
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      JSON.stringify({
        assets: { directory: './public', binding: 'ASSETS', not_found_handling: '404-page' },
      })
    )
    if (headers !== undefined) fs.writeFileSync(path.join(assetsDirectory, '_headers'), headers)
    if (redirects !== undefined) fs.writeFileSync(path.join(assetsDirectory, '_redirects'), redirects)
    fs.writeFileSync(path.join(assetsDirectory, 'index.html'), '<html></html>')
    let uploadDirectory: string | undefined
    try {
      const worker = new TestCommonConstruct(`test-asset-rules-${headers?.length}-${redirects?.length}`, {
        ...stack.construct.props,
        siteWranglerConfig: configDirectory,
      })
      const assets: any = await new Promise(resolve => worker.siteWorkerScript.assets.apply(resolve))
      uploadDirectory = assets.directory
      expect(assets).toEqual({
        directory: headers === undefined && redirects === undefined ? assetsDirectory : expect.any(String),
        config: {
          headers,
          redirects,
          notFoundHandling: '404-page',
        },
      })
      expect(listFiles(assets.directory)).toEqual(['index.html'])
    } finally {
      fs.rmSync(configDirectory, { recursive: true, force: true })
      if (uploadDirectory) fs.rmSync(uploadDirectory, { recursive: true, force: true })
    }
  })

  test('loads asset rules relative to the Wrangler config from a dist working directory', () => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-dist-rules-'))
    const assetsDirectory = path.join(configDirectory, 'public')
    const originalScript = stack.construct.props.siteWorkerScript
    const originalBindings = stack.construct.workerPlainTextBindingEnvironmentVariables
    const originalConfig = stack.construct.props.siteWranglerConfig
    const workingDirectory = path.join(configDirectory, 'infrastructure')
    const cwd = vi.spyOn(process, 'cwd').mockReturnValue(path.join(workingDirectory, 'dist'))
    fs.mkdirSync(assetsDirectory)
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      JSON.stringify({ assets: { directory: './public' } })
    )
    fs.writeFileSync(path.join(assetsDirectory, '_headers'), '/static/*\n  Cache-Control: public, max-age=14400\n')
    fs.writeFileSync(path.join(assetsDirectory, '_redirects'), '/old /new 301\n')
    try {
      stack.construct.props.siteWranglerConfig = '../'
      stack.construct.testTranslateWorkersBaseConfig()
      expect(stack.construct.props.siteWorkerScript.assets).toEqual({
        directory: expect.any(String),
        config: {
          headers: '/static/*\n  Cache-Control: public, max-age=14400\n',
          redirects: '/old /new 301\n',
          notFoundHandling: undefined,
        },
      })
      expect(listFiles(uploadedAssetsDirectory(stack.construct.props.siteWorkerScript))).toEqual([])
    } finally {
      fs.rmSync(uploadedAssetsDirectory(stack.construct.props.siteWorkerScript), { recursive: true, force: true })
      cwd.mockRestore()
      stack.construct.props.siteWranglerConfig = originalConfig
      stack.construct.props.siteWorkerScript = originalScript
      stack.construct.workerPlainTextBindingEnvironmentVariables = originalBindings
      fs.rmSync(configDirectory, { recursive: true, force: true })
    }
  })

  test.each([undefined, {}])('does not load rule files without an asset directory: %j', assets => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-no-assets-'))
    const originalScript = stack.construct.props.siteWorkerScript
    const originalBindings = stack.construct.workerPlainTextBindingEnvironmentVariables
    const originalConfig = stack.construct.props.siteWranglerConfig
    const configuredAssets = {
      directory: '/configured/assets',
      config: { headers: '/configured/*\n  X-Test: configured\n', redirects: '/from /to 301\n' },
    }
    fs.writeFileSync(path.join(configDirectory, 'wrangler.jsonc'), JSON.stringify({ assets }))
    try {
      stack.construct.props.siteWranglerConfig = configDirectory
      stack.construct.props.siteWorkerScript = { ...originalScript, assets: configuredAssets }
      stack.construct.testTranslateWorkersBaseConfig()
      expect(stack.construct.props.siteWorkerScript.assets).toEqual(
        assets
          ? {
              directory: undefined,
              config: { headers: undefined, redirects: undefined, notFoundHandling: undefined },
            }
          : configuredAssets
      )
    } finally {
      stack.construct.props.siteWranglerConfig = originalConfig
      stack.construct.props.siteWorkerScript = originalScript
      stack.construct.workerPlainTextBindingEnvironmentVariables = originalBindings
      fs.rmSync(configDirectory, { recursive: true, force: true })
    }
  })

  /** Translates the Wrangler config in `configDirectory` for a worker and returns the asset directory Pulumi uploads. */
  function translateAssetsDirectory(
    configDirectory: string,
    scriptName = 'upload-worker',
    workerAssetsExcludes?: string[]
  ): string {
    const originalScript = stack.construct.props.siteWorkerScript
    const originalBindings = stack.construct.workerPlainTextBindingEnvironmentVariables
    const originalConfig = stack.construct.props.siteWranglerConfig
    const originalExcludes = stack.construct.props.workerAssetsExcludes
    try {
      stack.construct.props.siteWranglerConfig = configDirectory
      stack.construct.props.workerAssetsExcludes = workerAssetsExcludes ?? originalExcludes
      stack.construct.props.siteWorkerScript = { ...originalScript, scriptName }
      stack.construct.testTranslateWorkersBaseConfig()
      return uploadedAssetsDirectory(stack.construct.props.siteWorkerScript)
    } finally {
      stack.construct.props.siteWranglerConfig = originalConfig
      stack.construct.props.workerAssetsExcludes = originalExcludes
      stack.construct.props.siteWorkerScript = originalScript
      stack.construct.workerPlainTextBindingEnvironmentVariables = originalBindings
    }
  }

  test('uses configured worker asset exclusions instead of the defaults', () => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-custom-excludes-'))
    const assetsDirectory = path.join(configDirectory, 'public')
    const files = ['_headers', '.assetsignore', 'index.html', 'skip.txt']
    fs.mkdirSync(assetsDirectory)
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      JSON.stringify({ assets: { directory: './public' } })
    )
    for (const file of files) fs.writeFileSync(path.join(assetsDirectory, file), `contents of ${file}`)
    let uploadDirectory: string | undefined
    try {
      uploadDirectory = translateAssetsDirectory(configDirectory, 'custom-excludes-worker', ['skip.txt'])
      expect(listFiles(uploadDirectory)).toEqual(['.assetsignore', '_headers', 'index.html'])
    } finally {
      fs.rmSync(configDirectory, { recursive: true, force: true })
      if (uploadDirectory) fs.rmSync(uploadDirectory, { recursive: true, force: true })
    }
  })

  test('uploads the assets without the root files Wrangler leaves out', () => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-upload-'))
    const assetsDirectory = path.join(configDirectory, 'public')
    const files = ['.assetsignore', '_headers', '_redirects', 'index.html', 'static/_headers', 'static/app.js']
    fs.mkdirSync(path.join(assetsDirectory, 'static'), { recursive: true })
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      JSON.stringify({ assets: { directory: './public' } })
    )
    for (const file of files) fs.writeFileSync(path.join(assetsDirectory, file), `contents of ${file}`)
    let uploadDirectory: string | undefined
    try {
      uploadDirectory = translateAssetsDirectory(configDirectory)
      expect(uploadDirectory).not.toBe(assetsDirectory)
      expect(listFiles(uploadDirectory)).toEqual(['index.html', 'static/_headers', 'static/app.js'])
      expect(fs.readFileSync(path.join(uploadDirectory, 'static/app.js'), 'utf8')).toBe('contents of static/app.js')
      expect(listFiles(assetsDirectory)).toEqual(files)
    } finally {
      fs.rmSync(configDirectory, { recursive: true, force: true })
      if (uploadDirectory) fs.rmSync(uploadDirectory, { recursive: true, force: true })
    }
  })

  test('stages the assets at a path that only changes with the worker and the staged contents', () => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-restage-'))
    const assetsDirectory = path.join(configDirectory, 'public')
    fs.mkdirSync(assetsDirectory)
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      JSON.stringify({ assets: { directory: './public' } })
    )
    for (const file of ['_headers', 'index.html', 'removed.html'])
      fs.writeFileSync(path.join(assetsDirectory, file), '')
    const uploadDirectories: string[] = []
    try {
      uploadDirectories.push(translateAssetsDirectory(configDirectory, 'worker-a'))
      uploadDirectories.push(translateAssetsDirectory(configDirectory, 'worker-a'))
      fs.rmSync(path.join(assetsDirectory, 'removed.html'))
      uploadDirectories.push(translateAssetsDirectory(configDirectory, 'worker-a'))
      uploadDirectories.push(translateAssetsDirectory(configDirectory, 'worker-b'))

      const [first, unchanged, changed, otherWorker] = uploadDirectories
      expect(unchanged).toBe(first)
      expect(changed).not.toBe(first)
      expect(listFiles(changed)).toEqual(['index.html'])
      // Staging again never changes or removes a copy another run may still be uploading
      expect(listFiles(first)).toEqual(['index.html', 'removed.html'])
      expect(otherWorker).not.toBe(changed)
      expect(listFiles(otherWorker)).toEqual(['index.html'])
      const stagingKeys = new Set(uploadDirectories.map(directory => path.basename(directory).split('-')[0]))
      const unfinishedCopies = fs
        .readdirSync(path.dirname(first))
        .filter(entry => [...stagingKeys].some(key => entry.startsWith(`.${key}-`)))
      expect(unfinishedCopies).toEqual([])
    } finally {
      fs.rmSync(configDirectory, { recursive: true, force: true })
      for (const directory of uploadDirectories) fs.rmSync(directory, { recursive: true, force: true })
    }
  })

  test('surfaces a failure to put the staged copy in place, without leaving it behind', () => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-rename-failure-'))
    const assetsDirectory = path.join(configDirectory, 'public')
    fs.mkdirSync(assetsDirectory)
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      JSON.stringify({ assets: { directory: './public' } })
    )
    fs.writeFileSync(path.join(assetsDirectory, '_headers'), '')
    fs.writeFileSync(path.join(assetsDirectory, 'index.html'), '')
    const stagingRoot = path.join(os.tmpdir(), 'cdk-utils-cloudflare', 'worker-assets')
    const renameError = Object.assign(new Error('permission denied'), { code: 'EACCES' })
    const renameSync = vi.spyOn(fs, 'renameSync').mockImplementationOnce(() => {
      throw renameError
    })
    const before = fs.existsSync(stagingRoot) ? new Set(fs.readdirSync(stagingRoot)) : new Set<string>()
    try {
      expect(() => translateAssetsDirectory(configDirectory, 'rename-failure-worker')).toThrow(renameError)
      expect(fs.readdirSync(stagingRoot).filter(entry => !before.has(entry))).toEqual([])
    } finally {
      renameSync.mockRestore()
      fs.rmSync(configDirectory, { recursive: true, force: true })
    }
  })

  test("removes a worker's staged copies last used more than a day ago", () => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-prune-'))
    const assetsDirectory = path.join(configDirectory, 'public')
    fs.mkdirSync(assetsDirectory)
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      JSON.stringify({ assets: { directory: './public' } })
    )
    fs.writeFileSync(path.join(assetsDirectory, '_headers'), '')
    fs.writeFileSync(path.join(assetsDirectory, 'index.html'), 'first')
    const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    const uploadDirectories: string[] = []
    try {
      const reused = translateAssetsDirectory(configDirectory, 'prune-worker')
      uploadDirectories.push(reused)
      fs.utimesSync(reused, twoDaysAgo, twoDaysAgo)
      // Staging the same contents again reuses the copy and marks it as used
      expect(translateAssetsDirectory(configDirectory, 'prune-worker')).toBe(reused)
      expect(fs.statSync(reused).mtimeMs).toBeGreaterThan(twoDaysAgo.getTime())

      fs.writeFileSync(path.join(assetsDirectory, 'index.html'), 'second')
      const recent = translateAssetsDirectory(configDirectory, 'prune-worker')
      uploadDirectories.push(recent)
      expect(fs.existsSync(reused)).toBe(true)

      fs.utimesSync(reused, twoDaysAgo, twoDaysAgo)
      fs.writeFileSync(path.join(assetsDirectory, 'index.html'), 'third')
      uploadDirectories.push(translateAssetsDirectory(configDirectory, 'prune-worker'))
      expect(fs.existsSync(reused)).toBe(false)
      expect(fs.existsSync(recent)).toBe(true)
    } finally {
      fs.rmSync(configDirectory, { recursive: true, force: true })
      for (const directory of uploadDirectories) fs.rmSync(directory, { recursive: true, force: true })
    }
  })

  test('leaves out the assets matching the .assetsignore patterns', () => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-assetsignore-'))
    const assetsDirectory = path.join(configDirectory, 'public')
    const files = [
      'app.js.map',
      'docs/guide.md',
      'docs/readme.md',
      'index.html',
      'keep.map',
      'secret/key.txt',
      'secret/nested/key.txt',
      'static/app.js',
      'static/app.js.map',
    ]
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      JSON.stringify({ assets: { directory: './public' } })
    )
    for (const file of files) {
      fs.mkdirSync(path.dirname(path.join(assetsDirectory, file)), { recursive: true })
      fs.writeFileSync(path.join(assetsDirectory, file), '')
    }
    fs.writeFileSync(
      path.join(assetsDirectory, '.assetsignore'),
      ['# build output', '*.map', '!keep.map', 'secret/', 'docs/*', '!docs/readme.md', ''].join('\n')
    )
    let uploadDirectory: string | undefined
    try {
      uploadDirectory = translateAssetsDirectory(configDirectory)
      expect(listFiles(uploadDirectory)).toEqual(['docs/readme.md', 'index.html', 'keep.map', 'static/app.js'])
    } finally {
      fs.rmSync(configDirectory, { recursive: true, force: true })
      if (uploadDirectory) fs.rmSync(uploadDirectory, { recursive: true, force: true })
    }
  })

  test.each([
    ['not UTF-8', Buffer.from([0x2a, 0x2e, 0x6d, 0x61, 0x70, 0xff])],
    ['a null character', Buffer.from('*.map\0\n')],
  ])('rejects an .assetsignore file with %s', (_, contents) => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-invalid-assetsignore-'))
    fs.writeFileSync(path.join(configDirectory, 'wrangler.jsonc'), JSON.stringify({ assets: { directory: '.' } }))
    fs.writeFileSync(path.join(configDirectory, '.assetsignore'), contents)
    try {
      expect(() => translateAssetsDirectory(configDirectory)).toThrow(
        `The .assetsignore file at "${path.join(configDirectory, '.assetsignore')}" must be UTF-8 encoded`
      )
    } finally {
      fs.rmSync(configDirectory, { recursive: true, force: true })
    }
  })

  test.each(['_headers', '_redirects', '.assetsignore'])('surfaces errors reading an existing %s file', filename => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-invalid-rules-'))
    const originalScript = stack.construct.props.siteWorkerScript
    const originalBindings = stack.construct.workerPlainTextBindingEnvironmentVariables
    const originalConfig = stack.construct.props.siteWranglerConfig
    fs.writeFileSync(path.join(configDirectory, 'wrangler.jsonc'), JSON.stringify({ assets: { directory: '.' } }))
    fs.mkdirSync(path.join(configDirectory, filename))
    try {
      stack.construct.props.siteWranglerConfig = configDirectory
      expect(() => stack.construct.testTranslateWorkersBaseConfig()).toThrow(/EISDIR/)
    } finally {
      stack.construct.props.siteWranglerConfig = originalConfig
      stack.construct.props.siteWorkerScript = originalScript
      stack.construct.workerPlainTextBindingEnvironmentVariables = originalBindings
      fs.rmSync(configDirectory, { recursive: true, force: true })
    }
  })

  test.each([1, 0, 0.25, undefined])('translates observability sampling rate %s', samplingRate => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-observability-'))
    const originalScript = stack.construct.props.siteWorkerScript
    const originalBindings = stack.construct.workerPlainTextBindingEnvironmentVariables
    const originalConfig = stack.construct.props.siteWranglerConfig
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      JSON.stringify({
        observability: {
          enabled: true,
          head_sampling_rate: samplingRate,
          logs: { enabled: true, head_sampling_rate: 0.5 },
          traces: { enabled: true, head_sampling_rate: 0.1 },
        },
      })
    )
    try {
      stack.construct.props.siteWranglerConfig = configDirectory
      stack.construct.testTranslateWorkersBaseConfig()
      expect(stack.construct.props.siteWorkerScript.observability).toEqual({
        enabled: true,
        headSamplingRate: samplingRate,
        logs: { enabled: true, invocationLogs: true, headSamplingRate: 0.5 },
        traces: { enabled: true, headSamplingRate: 0.1 },
      })
    } finally {
      stack.construct.props.siteWranglerConfig = originalConfig
      stack.construct.props.siteWorkerScript = originalScript
      stack.construct.workerPlainTextBindingEnvironmentVariables = originalBindings
      fs.rmSync(configDirectory, { recursive: true, force: true })
    }
  })

  test('translates per-entrypoint cache settings and cross-version caching', () => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-exports-'))
    const originalScript = stack.construct.props.siteWorkerScript
    const originalBindings = stack.construct.workerPlainTextBindingEnvironmentVariables
    const originalConfig = stack.construct.props.siteWranglerConfig
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      JSON.stringify({
        cache: { enabled: true, cross_version_cache: true },
        exports: {
          default: { type: 'worker', cache: { enabled: false } },
          Cached: { type: 'worker', cache: { enabled: true } },
          Inherited: { type: 'worker' },
          Counter: { type: 'durable-object', storage: 'sqlite' },
        },
      })
    )
    try {
      stack.construct.props.siteWranglerConfig = configDirectory
      stack.construct.testTranslateWorkersBaseConfig()
      expect(stack.construct.props.siteWorkerScript.cacheOptions).toStrictEqual({
        enabled: true,
        crossVersionCache: true,
      })
      expect(stack.construct.props.siteWorkerScript.exports).toStrictEqual({
        default: { type: 'worker', cache: { enabled: false } },
        Cached: { type: 'worker', cache: { enabled: true } },
        Inherited: { type: 'worker' },
      })
    } finally {
      stack.construct.props.siteWranglerConfig = originalConfig
      stack.construct.props.siteWorkerScript = originalScript
      stack.construct.workerPlainTextBindingEnvironmentVariables = originalBindings
      fs.rmSync(configDirectory, { recursive: true, force: true })
    }
  })

  test.each([
    ['only Durable Object entries', { Counter: { type: 'durable-object', storage: 'sqlite' } }],
    ['no exports map', undefined],
  ])('leaves exports to the script props when the Wrangler config has %s', (_label, exports) => {
    const configDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'worker-site-no-exports-'))
    const originalScript = stack.construct.props.siteWorkerScript
    const originalBindings = stack.construct.workerPlainTextBindingEnvironmentVariables
    const originalConfig = stack.construct.props.siteWranglerConfig
    const scriptExports = { Configured: { type: 'worker', cache: { enabled: true } } }
    fs.writeFileSync(
      path.join(configDirectory, 'wrangler.jsonc'),
      JSON.stringify({ cache: { enabled: true }, exports })
    )
    try {
      stack.construct.props.siteWranglerConfig = configDirectory
      stack.construct.props.siteWorkerScript = { ...originalScript, exports: scriptExports }
      stack.construct.testTranslateWorkersBaseConfig()
      expect(stack.construct.props.siteWorkerScript.cacheOptions).toStrictEqual({ enabled: true })
      expect(stack.construct.props.siteWorkerScript.exports).toBe(scriptExports)
    } finally {
      stack.construct.props.siteWranglerConfig = originalConfig
      stack.construct.props.siteWorkerScript = originalScript
      stack.construct.workerPlainTextBindingEnvironmentVariables = originalBindings
      fs.rmSync(configDirectory, { recursive: true, force: true })
    }
  })
})

describe('TestCloudflareWorkerSite', () => {
  expect(stack.construct.siteZone).toBeDefined()
  test('provisions zone as expected', () => {
    const zone = stack.construct.siteZone as Zone
    pulumi.all([zone.id, zone.urn, zone.name]).apply(([id, urn, name]) => {
      expect(id).toBeDefined()
      expect(urn).toBeDefined()
      expect(name).toEqual('gradientedge.io')
    })
  })
})

describe('TestCloudflareWorkerSite', () => {
  expect(stack.construct.siteWorkerScript).toBeDefined()
  test('provisions worker script as expected', () => {
    pulumi
      .all([
        stack.construct.siteWorkerScript.id,
        stack.construct.siteWorkerScript.urn,
        stack.construct.siteWorkerScript.accountId,
        stack.construct.siteWorkerScript.bindings,
        stack.construct.siteWorkerScript.content,
        stack.construct.siteWorkerScript.scriptName,
      ])
      .apply(([id, urn, accountId, bindings, content, scriptName]) => {
        expect(id).toEqual('test-common-stack-worker-script-id')
        expect(urn).toEqual(
          'urn:pulumi:stack::project::construct:test-common-stack$cloudflare:index/workersScript:WorkersScript::test-common-stack-worker-script'
        )
        expect(accountId).toEqual('test-account')
        expect(bindings).toEqual([])
        expect(content).toBeDefined()
        expect(scriptName).toEqual('test-script-dev')
      })
  })
})

describe('TestCloudflareWorkerSite', () => {
  expect(stack.construct.siteWorkerDomain).toBeDefined()
  test('provisions workers custom domain as expected', () => {
    pulumi
      .all([
        stack.construct.siteWorkerDomain.id,
        stack.construct.siteWorkerDomain.urn,
        stack.construct.siteWorkerDomain.accountId,
        stack.construct.siteWorkerDomain.hostname,
        stack.construct.siteWorkerDomain.service,
        stack.construct.siteWorkerDomain.zoneId,
      ])
      .apply(([id, urn, accountId, hostname, service, zoneId]) => {
        expect(id).toEqual('test-common-stack-worker-domain-id')
        expect(urn).toEqual(
          'urn:pulumi:stack::project::construct:test-common-stack$cloudflare:index/workersCustomDomain:WorkersCustomDomain::test-common-stack-worker-domain'
        )
        expect(accountId).toEqual('test-account')
        expect(hostname).toEqual('test.app.gradientedge.io')
        expect(service).toEqual('test-script-dev')
        expect(zoneId).toEqual('mock-zone-id')
      })
  })
})

describe('TestCloudflareWorkerSite', () => {
  expect(stack.construct.siteRuleSet).toBeDefined()
  test('provisions ruleset as expected', () => {
    pulumi
      .all([
        stack.construct.siteRuleSet.id,
        stack.construct.siteRuleSet.urn,
        stack.construct.siteRuleSet.name,
        stack.construct.siteRuleSet.rules,
      ])
      .apply(([id, urn, name, rules]) => {
        expect(id).toEqual('test-common-stack-rule-id')
        expect(urn).toEqual(
          'urn:pulumi:stack::project::construct:test-common-stack$cloudflare:index/ruleset:Ruleset::test-common-stack-rule'
        )
        expect(name).toEqual('testRuleSet')
        expect(rules).toEqual({
          action: 'set_cache_settings',
        })
      })
  })
})

describe('TestCloudflareWorkerSite', () => {
  expect(stack.construct.siteZoneSetting).toBeDefined()
  test('provisions zone settings override as expected', () => {
    pulumi
      .all([
        stack.construct.siteZoneSetting.id,
        stack.construct.siteZoneSetting.urn,
        stack.construct.siteZoneSetting.settingId,
        stack.construct.siteZoneSetting.value,
        stack.construct.siteZoneSetting.zoneId,
      ])
      .apply(([id, urn, settingId, value, zoneId]) => {
        expect(id).toEqual('test-common-stack-zone-setting-id')
        expect(urn).toEqual(
          'urn:pulumi:stack::project::construct:test-common-stack$cloudflare:index/zoneSetting:ZoneSetting::test-common-stack-zone-setting'
        )
        expect(settingId).toEqual('always_online')
        expect(value).toEqual('on')
        expect(zoneId).toEqual('mock-zone-id')
      })
  })
})

describe('TestCloudflareWorkerSite - useExistingZone', () => {
  test('resolves existing zone when useExistingZone is true', () => {
    const existingZoneStack = new TestExistingZoneCloudflareStack('test-existing-zone-stack', testStackProps)
    expect(existingZoneStack.construct.siteZone).toBeDefined()
    const zone = existingZoneStack.construct.siteZone as Output<GetZoneResult>
    pulumi.all([zone.id, zone.zoneId]).apply(([id, zoneId]) => {
      expect(id).toBeDefined()
      expect(zoneId).toBeDefined()
    })
  })
})

describe('TestCloudflareWorkerSite - No RuleSet or ZoneSetting', () => {
  test('skips ruleset and zone setting when not provided', () => {
    const noRuleSetStack = new TestNoRuleSetCloudflareStack('test-no-ruleset-stack', testStackProps)
    expect(noRuleSetStack.construct.siteRuleSet).toBeUndefined()
    expect(noRuleSetStack.construct.siteZoneSetting).toBeUndefined()
  })
})

class TestSecretsConstruct extends CloudflareWorkerSite {
  declare props: TestCloudflareStackProps

  constructor(name: string, props: TestCloudflareStackProps) {
    super(name, props)
    this.initResources()
  }

  public testResolveSecretFromAWS(secretName: string) {
    return this.resolveSecretFromAWS(secretName)
  }

  public testResolveSecretFromAzure(resourceGroupName: string, keyVaultName: string, secretKey: string) {
    return this.resolveSecretFromAzure(resourceGroupName, keyVaultName, secretKey)
  }
}

class TestSecretsCloudflareStack extends CommonCloudflareStack {
  declare props: TestCloudflareStackProps
  declare construct: TestSecretsConstruct

  constructor(name: string, props: TestCloudflareStackProps) {
    super(name, testStackProps)
    this.construct = new TestSecretsConstruct(props.name, this.props)
  }

  protected determineConstructProps(props: TestCloudflareStackProps) {
    return {
      ...super.determineConstructProps(props),
      siteWorkerAsset: sampleHtmlPath,
      siteSubDomain: `test.app`,
    }
  }
}

describe('TestCloudflareWorkerSite - resolveSecretFromAWS', () => {
  test('returns undefined when secretsProvider is not aws', () => {
    const secretsStack = new TestSecretsCloudflareStack('test-secrets-aws-stack', testStackProps)
    const result = secretsStack.construct.testResolveSecretFromAWS('my-secret')
    expect(result).toBeUndefined()
  })
})

describe('TestCloudflareWorkerSite - resolveSecretFromAzure', () => {
  test('returns undefined when secretsProvider is not azure', () => {
    const secretsStack = new TestSecretsCloudflareStack('test-secrets-azure-stack', testStackProps)
    const result = secretsStack.construct.testResolveSecretFromAzure('my-rg', 'my-vault', 'my-secret')
    expect(result).toBeUndefined()
  })
})
