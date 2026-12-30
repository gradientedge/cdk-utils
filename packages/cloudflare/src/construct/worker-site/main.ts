import { createHash } from 'crypto'
import fs from 'fs'
import os from 'os'
import * as path from 'path'

import * as aws from '@pulumi/aws'
import * as azure from '@pulumi/azure-native'
import {
  GetZoneResult,
  Ruleset,
  WorkersCustomDomain,
  WorkersScript,
  WorkersScriptSubdomain,
  Zone,
  ZoneSetting,
} from '@pulumi/cloudflare'
import { WorkersScriptBinding, WorkersScriptExports } from '@pulumi/cloudflare/types/input.js'
import { ComponentResourceOptions, Output } from '@pulumi/pulumi'
import * as std from '@pulumi/std'
import ignorePackage from 'ignore'
import { parse } from 'jsonc-parser'

import { CommonCloudflareConstruct } from '../../common/index.js'

import { CloudflareWorkerSiteProps } from './types.js'

/** How long an unfinished or replaced staged asset copy is kept before it is removed, in milliseconds */
const STALE_WORKER_ASSETS_COPY_MS = 24 * 60 * 60 * 1000

/** An entry in a Wrangler `exports` map. */
interface WranglerExport {
  type?: string
  cache?: { enabled?: boolean }
}

/**
 * Provides a construct to create and deploy a cloudflare worker site.
 * Wrangler asset directories are resolved relative to their configuration file;
 * optional _headers and _redirects files are forwarded to the Workers asset configuration
 * and, as with Wrangler, are not uploaded as assets, nor are paths matching `.assetsignore` patterns.
 * Per-entrypoint cache settings from the Wrangler `exports` map are forwarded to the Workers script.
 * @example
 * import { CloudflareWorkerSite, CloudflareWorkerSiteProps } '@gradientedge/cdk-utils'
 * import { Construct } from 'constructs'
 *
 * class CustomConstruct extends CloudflareWorkerSite {
 *   constructor(parent: Construct, id: string, props: CloudflareWorkerSiteProps) {
 *     super(parent, id, props)
 *     this.props = props
 *     this.id = id
 *     this.initResources()
 *   }
 * }
 * @category Construct
 */
export class CloudflareWorkerSite extends CommonCloudflareConstruct {
  declare props: CloudflareWorkerSiteProps

  /* worker site resources */
  /** The Cloudflare zone (created or resolved) for the worker site */
  siteZone: Zone | Output<GetZoneResult>
  /** The Cloudflare Workers script resource */
  siteWorkerScript: WorkersScript
  /** The Cloudflare Workers custom domain resource */
  siteWorkerDomain: WorkersCustomDomain
  /** Optional workers.dev subdomain configuration for the script */
  siteWorkerSubdomain: WorkersScriptSubdomain
  /** The Cloudflare ruleset resource for the worker site */
  siteRuleSet: Ruleset
  /** The Cloudflare zone setting resource for the worker site */
  siteZoneSetting: ZoneSetting
  /** Plain text binding environment variables for the worker script */
  workerPlainTextBindingEnvironmentVariables: WorkersScriptBinding[] = []
  /** Secret text binding environment variables for the worker script */
  workerSecretTextBindingEnvironmentVariables: WorkersScriptBinding[] = []

  /**
   * @summary Create a new CloudflareWorkerSite
   * @param id scoped id of the resource
   * @param props the worker site properties
   * @param options optional Pulumi component resource options
   */
  constructor(id: string, props: CloudflareWorkerSiteProps, options?: ComponentResourceOptions) {
    super(id, props)
    this.props = props
    this.options = options
    this.id = id
  }

  /**
   * @summary Initialise and provision resources
   */
  protected initResources() {
    this.translateWorkersBaseConfig()
    this.resolveWorkerAssetPath()
    this.resolveZone()
    this.createWorkerPlainTextBindingEnvironmentVariables()
    this.createWorkerSecretTextBindingEnvironmentVariables()
    this.resolveEnvironmentVariables()
    this.createWorker()
    this.createWorkerDomain()
    this.createWorkerSubdomain()
    this.createRuleset()
    this.createZoneSetting()
  }

  /**
   * @summary Resolve the zone to use for the worker site
   */
  protected resolveZone() {
    if (this.props.useExistingZone) {
      this.siteZone = this.zoneManager.resolveZone(`${this.id}-zone`, this)
    } else {
      this.siteZone = this.zoneManager.createZone(`${this.id}-zone`, this, this.props.siteZone)
    }
  }

  /**
   * @summary Resolve the environment variables to use for the static site
   */
  protected resolveEnvironmentVariables() {
    /* merge plain text and secret text bindings into the worker script configuration */
    this.props.siteWorkerScript = {
      ...this.props.siteWorkerScript,
      bindings: this.workerPlainTextBindingEnvironmentVariables.concat(
        this.workerSecretTextBindingEnvironmentVariables
      ),
    }
  }

  protected resolveWorkerAssetPath() {
    const cdkParentDir = path.resolve(process.cwd(), '..')
    const fromCwd = path.resolve(cdkParentDir, this.props.siteWorkerAsset)
    const fromDist = path.resolve(cdkParentDir, '..', this.props.siteWorkerAsset)
    const workerAsset = [fromCwd, fromDist].find(candidate => fs.existsSync(candidate)) ?? fromCwd
    this.props.siteWorkerAsset = path.relative(cdkParentDir, workerAsset)
  }

  protected translateWorkersBaseConfig() {
    const configSource = this.props.siteWranglerConfig || this.props.siteSource
    if (!configSource) return
    const configRelPath = configSource.replace(/^\.\.\//, '')
    const fromCwd = path.resolve(process.cwd(), '..', configRelPath, 'wrangler.jsonc')
    const fromDist = path.resolve(process.cwd(), '..', '..', configRelPath, 'wrangler.jsonc')
    const configPath = fs.existsSync(fromCwd) ? fromCwd : fromDist
    const configText = fs.readFileSync(configPath, 'utf8')
    const wranglerConfig = parse(configText) as {
      name?: string
      main?: string
      compatibility_date?: string
      compatibility_flags?: string[]
      cache?: { enabled?: boolean; cross_version_cache?: boolean }
      exports?: Record<string, WranglerExport>
      observability?: {
        enabled?: boolean
        head_sampling_rate?: number
        logs?: { enabled?: boolean; invocation_logs?: boolean; head_sampling_rate?: number }
        traces?: { enabled?: boolean; head_sampling_rate?: number }
      }
      assets?: { directory?: string; binding?: string; not_found_handling?: string }
      vars?: Record<string, string>
    }
    const assetsDirectory = wranglerConfig.assets?.directory
      ? path.resolve(path.dirname(configPath), wranglerConfig.assets.directory)
      : undefined
    const headersPath = assetsDirectory ? path.join(assetsDirectory, '_headers') : undefined
    const redirectsPath = assetsDirectory ? path.join(assetsDirectory, '_redirects') : undefined
    const scriptName = this.props.siteWorkerScript.scriptName ?? wranglerConfig.name

    this.workerPlainTextBindingEnvironmentVariables = [
      ...Object.entries(wranglerConfig.vars ?? {}).map(([name, text]) => ({ name, text, type: 'plain_text' })),
      ...(wranglerConfig.assets?.binding ? [{ name: wranglerConfig.assets.binding, type: 'assets' }] : []),
    ]
    this.props.siteWorkerScript = {
      ...this.props.siteWorkerScript,
      scriptName,
      mainModule: wranglerConfig.main ?? this.props.siteWorkerScript?.mainModule,
      compatibilityDate: wranglerConfig.compatibility_date ?? this.props.siteWorkerScript?.compatibilityDate,
      compatibilityFlags: wranglerConfig.compatibility_flags ?? this.props.siteWorkerScript?.compatibilityFlags,
      cacheOptions: wranglerConfig.cache
        ? {
            enabled: wranglerConfig.cache.enabled,
            ...(wranglerConfig.cache.cross_version_cache === undefined
              ? {}
              : { crossVersionCache: wranglerConfig.cache.cross_version_cache }),
          }
        : this.props.siteWorkerScript?.cacheOptions,
      exports: this.translateWorkerEntrypointExports(wranglerConfig.exports) ?? this.props.siteWorkerScript?.exports,
      observability: wranglerConfig.observability
        ? {
            enabled: wranglerConfig.observability.enabled ?? false,
            headSamplingRate: wranglerConfig.observability.head_sampling_rate,
            logs: wranglerConfig.observability.logs
              ? {
                  enabled: wranglerConfig.observability.logs.enabled ?? wranglerConfig.observability.enabled ?? false,
                  invocationLogs: wranglerConfig.observability.logs.invocation_logs ?? true,
                  headSamplingRate: wranglerConfig.observability.logs.head_sampling_rate,
                }
              : undefined,
            traces: wranglerConfig.observability.traces
              ? {
                  enabled: wranglerConfig.observability.traces.enabled,
                  headSamplingRate: wranglerConfig.observability.traces.head_sampling_rate,
                }
              : undefined,
          }
        : this.props.siteWorkerScript?.observability,
      assets: wranglerConfig.assets
        ? {
            config: {
              headers: headersPath && fs.existsSync(headersPath) ? fs.readFileSync(headersPath, 'utf8') : undefined,
              redirects:
                redirectsPath && fs.existsSync(redirectsPath) ? fs.readFileSync(redirectsPath, 'utf8') : undefined,
              notFoundHandling: wranglerConfig.assets.not_found_handling,
            },
            directory: assetsDirectory
              ? this.resolveWorkerAssetsUploadDirectory(
                  assetsDirectory,
                  typeof scriptName === 'string' ? scriptName : wranglerConfig.name
                )
              : undefined,
          }
        : this.props.siteWorkerScript?.assets,
    }
  }

  /**
   * @summary Translate the Worker entrypoints declared in a Wrangler `exports` map
   * @param exports the Wrangler `exports` map, keyed by export name (`default` is the default export)
   * @returns the `worker` entries with their per-entrypoint cache settings, or `undefined` when there are none
   * @remarks
   * Only `type: "worker"` entries are translated. Other entries, such as Durable Object classes, are skipped: the Workers
   * script resource cannot declare their storage, so their lifecycle stays with `migrations`, which Cloudflare accepts
   * alongside `worker` entries.
   */
  protected translateWorkerEntrypointExports(
    exports?: Record<string, WranglerExport>
  ): Record<string, WorkersScriptExports> | undefined {
    const entrypoints = Object.entries(exports ?? {}).filter(([, value]) => value.type === 'worker')
    if (entrypoints.length === 0) return undefined
    return Object.fromEntries(
      entrypoints.map(([name, value]) => [
        name,
        value.cache?.enabled === undefined
          ? { type: 'worker' }
          : { type: 'worker', cache: { enabled: value.cache.enabled } },
      ])
    )
  }

  /**
   * @summary Resolve the directory Pulumi uploads as the worker's static assets
   * @param assetsDirectory the asset directory resolved from the Wrangler configuration
   * @param scriptName the worker script name, which keeps each worker's staged copy separate
   * @returns the asset directory, or a staged copy of it without the files Wrangler doesn't upload
   * @remarks
   * The Workers provider uploads every file in the directory, so `_headers` and `_redirects` would otherwise be served
   * as static files (e.g. `GET /_headers`). Like Wrangler, this leaves them and `.assetsignore` out when they are at the
   * root of the directory (a file of the same name in a subdirectory is still uploaded), and leaves out the paths
   * matching the gitignore-style patterns in `.assetsignore`. Without any of these root files the directory is used as
   * it is.
   *
   * The Pulumi state stores the upload directory, and the provider reads it again on every refresh, on whichever
   * machine runs it. The copy is therefore staged at a path that depends only on the worker's script name, not on the
   * machine, the checkout or the contents: `<tmp>/cdk-utils-cloudflare/worker-assets/<script name>`. Every run stages
   * the copy again before the provider reads it, so the stored path exists on a fresh machine too. A copy that already
   * has the same contents is left untouched, so runs staging an unchanged worker at the same time (e.g. parallel
   * deployments on one machine) don't disturb each other.
   */
  protected resolveWorkerAssetsUploadDirectory(assetsDirectory: string, scriptName?: string) {
    const workerAssetsExcludes = this.props.workerAssetsExcludes ?? ['_headers', '_redirects', '.assetsignore']
    const assetsIgnorePatterns = this.readWorkerAssetsIgnorePatterns(assetsDirectory)
    const hasExcludedFiles = workerAssetsExcludes.some(file => fs.existsSync(path.join(assetsDirectory, file)))
    if (!hasExcludedFiles && !assetsIgnorePatterns.length) return assetsDirectory

    const ignorer = ignorePackage
      .default()
      .add([...workerAssetsExcludes.map(file => `/${file}`), ...assetsIgnorePatterns])
    const stagingName = scriptName
      ? scriptName.replace(/[^\w.-]/g, '_')
      : `unnamed-${createHash('sha256').update(assetsDirectory).digest('hex').slice(0, 16)}`
    const stagingRoot = path.join(fs.existsSync('/tmp') ? '/tmp' : os.tmpdir(), 'cdk-utils-cloudflare', 'worker-assets')
    fs.mkdirSync(stagingRoot, { recursive: true })
    const stagingDirectory = fs.mkdtempSync(path.join(stagingRoot, `.${stagingName}-`))
    const replacedDirectory = path.join(stagingRoot, `.${stagingName}-replaced-${path.basename(stagingDirectory)}`)
    try {
      fs.cpSync(assetsDirectory, stagingDirectory, {
        recursive: true,
        dereference: true,
        filter: source => {
          const relativePath = path.relative(assetsDirectory, source).split(path.sep).join('/')
          if (!relativePath) return true
          // An ignored directory is skipped whole: gitignore patterns can't re-include files below an excluded directory
          return !ignorer.ignores(fs.statSync(source).isDirectory() ? `${relativePath}/` : relativePath)
        },
      })
      const uploadDirectory = path.join(stagingRoot, stagingName)
      const stagedHash = this.hashDirectoryFiles(stagingDirectory)
      if (!fs.existsSync(uploadDirectory) || this.hashDirectoryFiles(uploadDirectory) !== stagedHash) {
        // A directory can't be renamed over one that isn't empty, so the old copy is moved aside first
        try {
          fs.renameSync(uploadDirectory, replacedDirectory)
        } catch (error) {
          if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
        }
        try {
          fs.renameSync(stagingDirectory, uploadDirectory)
        } catch (error) {
          // Another run put a copy with the same contents in place first
          if (!fs.existsSync(uploadDirectory) || this.hashDirectoryFiles(uploadDirectory) !== stagedHash) throw error
        }
      }
      this.removeStaleWorkerAssetsCopies(stagingRoot, stagingName)
      return uploadDirectory
    } finally {
      fs.rmSync(stagingDirectory, { recursive: true, force: true })
      fs.rmSync(replacedDirectory, { recursive: true, force: true })
    }
  }

  /**
   * @summary Hash the files in a directory: their relative paths and contents, in a stable order
   * @param directory the directory to hash
   * @returns the first 16 hex characters of the SHA-256 hash
   */
  protected hashDirectoryFiles(directory: string) {
    const hash = createHash('sha256')
    const files = fs
      .readdirSync(directory, { recursive: true, encoding: 'utf8' })
      .filter(file => fs.statSync(path.join(directory, file)).isFile())
      .map(file => file.split(path.sep).join('/'))
      .sort()
    for (const file of files) {
      const contents = fs.readFileSync(path.join(directory, file))
      hash.update(`${file}\0${contents.length}\0`).update(contents)
    }
    return hash.digest('hex').slice(0, 16)
  }

  /**
   * @summary Remove a worker's unfinished or replaced asset copies that were left behind more than a day ago
   * @param stagingRoot the directory the copies are staged in
   * @param stagingName the name of the worker's copy
   */
  protected removeStaleWorkerAssetsCopies(stagingRoot: string, stagingName: string) {
    const cutoff = Date.now() - STALE_WORKER_ASSETS_COPY_MS
    for (const entry of fs.readdirSync(stagingRoot)) {
      if (!entry.startsWith(`.${stagingName}-`)) continue
      const entryPath = path.join(stagingRoot, entry)
      // Another run may have removed it already
      const stats = fs.statSync(entryPath, { throwIfNoEntry: false })
      if (stats && stats.mtimeMs < cutoff) fs.rmSync(entryPath, { recursive: true, force: true })
    }
  }

  /**
   * @summary Read the patterns listed in the asset directory's `.assetsignore` file
   * @param assetsDirectory the asset directory resolved from the Wrangler configuration
   * @returns the lines of `.assetsignore`, or no patterns when the file doesn't exist
   * @throws if the file isn't valid UTF-8 or contains a null character, as Wrangler does
   */
  protected readWorkerAssetsIgnorePatterns(assetsDirectory: string) {
    const assetsIgnorePath = path.join(assetsDirectory, '.assetsignore')
    if (!fs.existsSync(assetsIgnorePath)) return []

    const contents = fs.readFileSync(assetsIgnorePath)
    let patterns: string
    try {
      patterns = new TextDecoder('utf-8', { fatal: true }).decode(contents)
      if (patterns.includes('\0')) throw new Error('The patterns contain a null character')
    } catch {
      throw new Error(
        `The .assetsignore file at "${assetsIgnorePath}" must be UTF-8 encoded and must not contain null characters.`
      )
    }
    return patterns.split('\n')
  }

  /**
   * @summary Create the plain text binding environment variables for the static site
   */
  protected createWorkerPlainTextBindingEnvironmentVariables() {}

  /**
   * @summary Create the secret text binding environment variables for the static site
   */
  protected createWorkerSecretTextBindingEnvironmentVariables() {}

  /**
   * @summary Create the worker
   */
  protected createWorker() {
    /* resolve the worker script content from the parent directory relative to the current working directory */
    const currentDirectory = path.resolve(process.cwd(), '..')
    const workerContent = fs.readFileSync(`${currentDirectory}/${this.props.siteWorkerAsset}`, 'utf-8')
    this.siteWorkerScript = this.workerManager.createWorkerScript(`${this.id}-worker-script`, this, {
      ...this.props.siteWorkerScript,
      content: workerContent,
    })
  }

  /**
   * @summary Create the worker domain
   */
  protected createWorkerDomain() {
    this.siteWorkerDomain = this.workerManager.createWorkerDomain(
      `${this.id}-worker-domain`,
      this,
      {
        ...this.props.siteWorkerDomain,
        environment: this.props.siteWorkerDomain.environment ?? 'production',
        hostname: `${this.props.siteSubDomain}.${this.props.domainName}`,
        service: this.siteWorkerScript.scriptName,
      },
      { dependsOn: [this.siteWorkerScript] }
    )
  }

  protected createWorkerSubdomain() {
    if (!this.props.siteWorkerSubdomain) return
    this.siteWorkerSubdomain = new WorkersScriptSubdomain(
      `${this.id}-worker-subdomain`,
      {
        ...this.props.siteWorkerSubdomain,
        accountId: this.props.accountId,
        scriptName: this.siteWorkerScript.scriptName,
      },
      { parent: this, dependsOn: [this.siteWorkerScript] }
    )
  }

  /**
   * @summary Resolve secrets from AWS Secrets Manager
   * @param secretName the secret name
   * @returns the secret value
   */
  protected resolveSecretFromAWS(secretName: string) {
    if (this.config.require('secretsProvider') !== 'aws') return
    /* v8 ignore start - requires real Pulumi backend for AWS invoke */
    const secret = aws.secretsmanager.getSecretOutput({ name: secretName })
    const secretVersion = aws.secretsmanager.getSecretVersionOutput({ secretId: secret.id })
    if (!secretVersion) throw new Error(`Unable to resolve secret:${secretName}`)
    return std.jsondecodeOutput({ input: secretVersion.secretString })
    /* v8 ignore stop */
  }

  /**
   * @summary Resolve secrets from Azure Key Vault
   *
   * @param resourceGroupName the resource group name where the key vault is located
   * @param keyVaultName the key vault name
   * @param secretKey the secret key
   * @returns the secret value
   */
  protected resolveSecretFromAzure(resourceGroupName: string, keyVaultName: string, secretKey: string) {
    if (this.config.require('secretsProvider') !== 'azure') return
    /* v8 ignore start - requires real Pulumi backend for Azure invoke */
    const secretValueData = azure.keyvault.getSecretOutput({
      resourceGroupName,
      secretName: secretKey,
      vaultName: keyVaultName,
    })
    if (!secretValueData) throw new Error(`Unable to resolve secret:${secretKey}`)
    return secretValueData.properties?.value
    /* v8 ignore stop */
  }

  /**
   * @summary Create the rules
   */
  protected createRuleset() {
    if (!this.props.siteRuleSet) return
    this.siteRuleSet = this.ruleSetManager.createRuleSet(`${this.id}-rule`, this, this.props.siteRuleSet)
  }

  /**
   * @summary Create zone settings override
   */
  protected createZoneSetting() {
    if (!this.props.siteZoneSetting) return
    this.siteZoneSetting = this.zoneManager.createZoneSetting(
      `${this.id}-zone-setting`,
      this,
      this.props.siteZoneSetting
    )
  }
}
