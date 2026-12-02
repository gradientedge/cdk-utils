import {
  Blob,
  BlobContainer,
  BlobServiceProperties,
  getStorageAccountOutput,
  getBlobContainerOutput,
  HttpProtocol,
  Kind,
  listStorageAccountSAS,
  ManagementPolicy,
  MinimumTlsVersion,
  Permissions,
  PublicAccess,
  Services,
  SignedResourceTypes,
  SkuName,
  StorageAccount,
  Table,
} from '@pulumi/azure-native/storage/index.js'
import * as pulumi from '@pulumi/pulumi'
import { ResourceOptions } from '@pulumi/pulumi'

import { CommonAzureConstruct } from '../../common/index.js'

import {
  ContainerSasTokenProps,
  ManagementPolicyProps,
  ResolveStorageAccountProps,
  ResolveStorageContainerProps,
  StorageAccountProps,
  StorageBlobProps,
  StorageContainerProps,
  StorageTableProps,
} from './types.js'

/**
 * Provides operations on Azure Storage using Pulumi
 * - A new instance of this class is injected into {@link CommonAzureConstruct} constructor.
 * - If a custom construct extends {@link CommonAzureConstruct}, an instance is available within the context.
 * @example
 * ```typescript
 * import { CommonAzureConstruct, CommonAzureStackProps } from '@gradientedge/cdk-utils'
 *
 * class CustomConstruct extends CommonAzureConstruct {
 *   constructor(name: string, props: CommonAzureStackProps) {
 *     super(name, props)
 *     this.props = props
 *     this.storageManager.createStorageAccount('MyAccount', this, props)
 *   }
 * }
 * ```
 * @category Service
 */
export class AzureStorageManager {
  /**
   * @summary Method to create a new storage account
   * SKU is used on creation but changes are ignored on subsequent updates.
   * @param id scoped id of the resource
   * @param scope scope in which this resource is defined
   * @param props storage account properties
   * @param resourceOptions Optional settings to control resource behaviour
   * @see [Pulumi Azure Native Storage Account]{@link https://www.pulumi.com/registry/packages/azure-native/api-docs/storage/storageaccount/}
   */
  public createStorageAccount(
    id: string,
    scope: CommonAzureConstruct,
    props: StorageAccountProps,
    resourceOptions?: ResourceOptions
  ) {
    if (!props) throw new Error(`Props undefined for ${id}`)

    const resourceGroupName =
      props.resourceGroupName ?? scope.resourceNameFormatter.format(scope.props.resourceGroupName)

    const storageAccount = new StorageAccount(
      `${id}-sa`,
      {
        ...props,
        accountName: scope.resourceNameFormatter
          .format(props.accountName?.toString(), scope.props.resourceNameOptions?.storageAccount)
          .replace(/\W/g, '')
          .toLowerCase(),
        allowBlobPublicAccess: props.allowBlobPublicAccess ?? false,
        // Pinned rather than defaulted: plaintext HTTP is never a hardening choice,
        // so there is no stronger value for a caller to ask for.
        enableHttpsTrafficOnly: true,
        isHnsEnabled: props.isHnsEnabled ?? false,
        // TLS1_3 exists in the enum but the storage API rejects it: "Minimum TLS
        // version 1.3 version is not supported". TLS1_2 is the highest it accepts.
        minimumTlsVersion: MinimumTlsVersion.TLS1_2,
        resourceGroupName,
        sku: props.sku ??
          scope.props.commonStorageAccountSku ?? {
            name: SkuName.Standard_LRS,
          },
        kind: props.kind ?? Kind.StorageV2,
        location: props.location ?? scope.props.location,
        tags: {
          environment: scope.props.stage,
          ...scope.props.defaultTags,
          ...props.tags,
        },
      },
      {
        parent: scope,
        ...resourceOptions,
        ignoreChanges: [...new Set([...(resourceOptions?.ignoreChanges ?? []), 'sku'])],
      }
    )

    if (!props.skipBlobServiceProperties) {
      new BlobServiceProperties(
        `${id}-blob-props`,
        {
          ...props.blobProperties,
          blobServicesName: 'default',
          accountName: storageAccount.name,
          resourceGroupName,
          deleteRetentionPolicy: props.blobProperties?.deleteRetentionPolicy ?? {
            enabled: true,
            days: 7,
          },
        },
        { parent: scope, dependsOn: [storageAccount], ...resourceOptions }
      )
    }

    return storageAccount
  }

  /**
   * @summary Method to create a new storage container (blob container)
   * @param id scoped id of the resource
   * @param scope scope in which this resource is defined
   * @param props storage container properties
   * @param resourceOptions Optional settings to control resource behaviour
   * @see [Pulumi Azure Native Blob Container]{@link https://www.pulumi.com/registry/packages/azure-native/api-docs/storage/blobcontainer/}
   */
  public createStorageContainer(
    id: string,
    scope: CommonAzureConstruct,
    props: StorageContainerProps,
    resourceOptions?: ResourceOptions
  ) {
    if (!props) throw new Error(`Props undefined for ${id}`)

    const resourceGroupName =
      props.resourceGroupName ?? scope.resourceNameFormatter.format(scope.props.resourceGroupName)

    return new BlobContainer(
      `${id}-sc`,
      {
        ...props,
        containerName: scope.resourceNameFormatter.format(
          props.containerName?.toString(),
          scope.props.resourceNameOptions?.storageContainer
        ),
        accountName: props.accountName,
        publicAccess: props.publicAccess ?? PublicAccess.None,
        resourceGroupName,
      },
      { parent: scope, ...resourceOptions }
    )
  }

  /**
   * @summary Method to create a new storage blob
   * @param id scoped id of the resource
   * @param scope scope in which this resource is defined
   * @param props storage blob properties
   * @param resourceOptions Optional settings to control resource behaviour
   * @see [Pulumi Azure Native Blob]{@link https://www.pulumi.com/registry/packages/azure-native/api-docs/storage/blob/}
   */
  public createStorageBlob(
    id: string,
    scope: CommonAzureConstruct,
    props: StorageBlobProps,
    resourceOptions?: ResourceOptions
  ) {
    if (!props) throw new Error(`Props undefined for ${id}`)

    const resourceGroupName =
      props.resourceGroupName ?? scope.resourceNameFormatter.format(scope.props.resourceGroupName)

    return new Blob(
      `${id}-sb`,
      {
        ...props,
        blobName: props.skipBlobNameFormatting
          ? props.blobName
          : scope.resourceNameFormatter.format(
              props.blobName?.toString(),
              scope.props.resourceNameOptions?.storageBlob
            ),
        accountName: props.accountName,
        containerName: props.containerName,
        resourceGroupName,
      },
      { parent: scope, ...resourceOptions }
    )
  }

  /**
   * @summary Generates a container-level SAS token for an existing Azure Storage container.
   *
   * This method generates a Shared Access Signature (SAS) token for secure container access.
   * The token is generated using Pulumi's listStorageAccountSAS function.
   *
   * @param id - Unique scoped identifier for the SAS token resource
   * @param scope - Pulumi construct scope
   * @param props - SAS options:
   *   - start: Optional start date in the format 'YYYY-MM-DD'. Defaults to today's date.
   *   - expiry: Optional expiry date in the format 'YYYY-MM-DD'. Defaults to 7 days from current date.
   * @param storageAccount - The storage account resource
   *
   * @returns A Pulumi Output containing the SAS token
   *
   * @see https://www.pulumi.com/registry/packages/azure-native/api-docs/storage/liststorageaccountsas/
   */
  public generateContainerSasToken(
    id: string,
    scope: CommonAzureConstruct,
    props: ContainerSasTokenProps,
    storageAccount: StorageAccount
  ) {
    const resourceGroupName = props.resourceGroupName ?? scope.resourceGroup.name

    return pulumi
      .all([storageAccount.name])
      .apply(([accountName]) => {
        return listStorageAccountSAS({
          accountName,
          resourceGroupName,
          protocols: props.httpsOnly === false ? HttpProtocol.Https_http : HttpProtocol.Https,
          sharedAccessStartTime: props.start ?? new Date().toISOString().split('T')[0],
          sharedAccessExpiryTime:
            props.expiry ?? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          permissions: props.permissions ?? Permissions.R,
          services: props.services ?? Services.B,
          resourceTypes: props.resourceTypes ?? SignedResourceTypes.O,
        })
      })
      .apply(result => result.accountSasToken)
  }

  /**
   * @summary Method to create a new storage management policy
   * @param id scoped id of the resource
   * @param scope scope in which this resource is defined
   * @param props storage management policy properties
   * @param resourceOptions Optional settings to control resource behaviour
   * @see [Pulumi Azure Native Storage Management Policy]{@link https://www.pulumi.com/registry/packages/azure-native/api-docs/storage/managementpolicy/}
   */
  public createManagementPolicy(
    id: string,
    scope: CommonAzureConstruct,
    props: ManagementPolicyProps,
    resourceOptions?: ResourceOptions
  ) {
    if (!props) throw new Error(`Props undefined for ${id}`)

    return new ManagementPolicy(
      `${id}`,
      { ...props, managementPolicyName: 'default' },
      { parent: scope, ...resourceOptions }
    )
  }

  /**
   * @summary Method to create a new storage table
   * @param id scoped id of the resource
   * @param scope scope in which this resource is defined
   * @param props storage table properties
   * @param resourceOptions Optional settings to control resource behaviour
   * @see [Pulumi Azure Native Storage Table]{@link https://www.pulumi.com/registry/packages/azure-native/api-docs/storage/table/}
   */
  public createTable(
    id: string,
    scope: CommonAzureConstruct,
    props: StorageTableProps,
    resourceOptions?: ResourceOptions
  ) {
    if (!props) throw new Error(`Props undefined for ${id}`)

    return new Table(`${id}`, props, { parent: scope, ...resourceOptions })
  }

  /**
   * @param id scoped id of the resource
   * @param scope scope in which this resource is defined
   * @param props storage account properties
   * @param resourceOptions Optional settings to control resource behaviour
   * @see [Pulumi Azure Native Storage Table]{@link https://www.pulumi.com/registry/packages/azure-native/api-docs/storage/table/}
   */
  public resolveStorageAccount(
    id: string,
    scope: CommonAzureConstruct,
    props: ResolveStorageAccountProps,
    resourceOptions?: ResourceOptions
  ) {
    return getStorageAccountOutput(
      {
        accountName: scope.resourceNameFormatter.format(
          props.accountName?.toString(),
          scope.props.resourceNameOptions?.storageAccount
        ),
        resourceGroupName: props.resourceGroupName ?? scope.resourceNameFormatter.format(scope.props.resourceGroupName),
      },
      { parent: scope, ...resourceOptions }
    )
  }

  /**
   * @param id scoped id of the resource
   * @param scope scope in which this resource is defined
   * @param props storage account container properties
   * @param resourceOptions Optional settings to control resource behaviour

   */
  public resolveStorageContainer(
    id: string,
    scope: CommonAzureConstruct,
    props: ResolveStorageContainerProps,
    resourceOptions?: ResourceOptions
  ) {
    return getBlobContainerOutput(
      {
        accountName: scope.resourceNameFormatter.format(
          props.accountName?.toString(),
          scope.props.resourceNameOptions?.storageAccount
        ),
        containerName: props.containerName,
        resourceGroupName: props.resourceGroupName ?? scope.resourceNameFormatter.format(scope.props.resourceGroupName),
      },
      { parent: scope, ...resourceOptions }
    )
  }
}
