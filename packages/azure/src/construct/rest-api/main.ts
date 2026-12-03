import {
  getApiManagementServiceOutput,
  listSubscriptionSecretsOutput,
  LoggerType,
} from '@pulumi/azure-native/apimanagement/index.js'
import { getComponentOutput, GetComponentResult } from '@pulumi/azure-native/applicationinsights/index.js'
import { PrincipalType } from '@pulumi/azure-native/authorization/index.js'
import { getVaultOutput } from '@pulumi/azure-native/keyvault/index.js'
import { AutoscaleSetting } from '@pulumi/azure-native/monitor/index.js'
import * as pulumi from '@pulumi/pulumi'
import { Output } from '@pulumi/pulumi'
import _ from 'lodash'

import { CommonAzureConstruct } from '../../common/index.js'
import { RoleDefinitionId } from '../../services/index.js'

import { AzureApi, AzureRestApiProps } from './types.js'

/**
 * Provides a construct to create and deploy an Azure API Management service with diagnostics and logging
 * @example
 * import { AzureRestApi, AzureRestApiProps } from '@gradientedge/cdk-utils'
 *
 * class CustomConstruct extends AzureRestApi {
 *   constructor(id: string, props: AzureRestApiProps) {
 *     super(id, props)
 *     this.props = props
 *     this.id = id
 *     this.initResources()
 *   }
 * }
 * @category Construct
 */
export class AzureRestApi extends CommonAzureConstruct {
  /** REST API properties */
  props: AzureRestApiProps
  /** Provisioned API Management resources */
  api: AzureApi = {} as AzureApi
  /** The resolved Application Insights component for telemetry */
  applicationInsights: Output<GetComponentResult>
  /** Azure Monitor autoscale setting for the API Management service */
  apiManagementAutoscaleSetting?: AutoscaleSetting

  /**
   * @summary Create a new AzureRestApi
   * @param id scoped id of the resource
   * @param props the REST API properties
   */
  constructor(id: string, props: AzureRestApiProps) {
    super(id, props)
    this.props = props
    this.id = id
  }

  /**
   * @summary Initialise and provision resources
   */
  public initResources() {
    this.createResourceGroup()
    this.resolveApiKeyVault()
    this.resolveCommonLogAnalyticsWorkspace()
    this.resolveApplicationInsights()
    this.createApiManagement()
    this.createApiManagementAutoscale()
    this.createNamespaceSecretRole()
    this.createNamespaceSecret()
    this.createSubscriptionKeySecret()
    this.createApiManagementCertificate()
    this.createApiManagementLogger()
    this.createApiDiagnostic()
    this.createDiagnosticLog()
  }

  /**
   * @summary Method to resolve the API authentication Key Vault
   */
  protected resolveApiKeyVault() {
    this.api.authKeyVault = getVaultOutput({
      vaultName: this.props.apiAuthKeyVault.name,
      resourceGroupName: this.props.apiAuthKeyVault.resourceGroupName,
    })
  }

  /**
   * @summary Method to resolve the Application Insights instance
   */
  protected resolveApplicationInsights() {
    if (!this.props.commonApplicationInsights || !this.props.commonApplicationInsights.resourceName) return

    this.applicationInsights = getComponentOutput({
      resourceName: this.props.commonApplicationInsights.resourceName,
      resourceGroupName: this.props.commonApplicationInsights.resourceGroupName,
    })
  }

  /**
   * @summary Method to create or resolve an existing API Management service
   */
  protected createApiManagement() {
    if (this.props.apiManagement.useExistingApiManagement) {
      /* Import existing APIM service outputs from another Pulumi stack.
         The output keys (apiId, apiName, apiResourceGroupName) must match
         the registerOutputs call at the bottom of this method. */
      if (this.props.apiManagement.apiStackName) {
        const apiStack = new pulumi.StackReference(this.props.apiManagement.apiStackName)
        this.api.id = apiStack.getOutput('apiId')
        this.api.name = apiStack.getOutput('apiName')
        this.api.resourceGroupName = apiStack.getOutput('apiResourceGroupName')
      }
    } else {
      this.api.apim = this.apiManagementManager.createApiManagementService(
        this.id,
        this,
        {
          ...this.props.apiManagement,
          serviceName: this.id,
          location: this.resourceGroup.location,
          resourceGroupName: this.resourceGroup.name,
        },
        undefined,
        undefined,
        { protect: true, ignoreChanges: ['hostnameConfigurations', 'enableClientCertificate'] }
      )
      this.api.id = this.api.apim.id
      this.api.name = this.api.apim.name
      this.api.resourceGroupName = this.resourceGroup.name

      /* Retrieve the APIM managed identity to grant Key Vault certificate access.
         The identity must be resolved separately as it's not available until
         the APIM service is created. */
      const apimIdentity = getApiManagementServiceOutput({
        serviceName: this.api.apim.name,
        resourceGroupName: this.resourceGroup.name,
      }).identity

      if (this.props.apiManagement.certificateKeyVaultId && apimIdentity) {
        /* RBAC scope must be an ARM resource ID, not the Key Vault secret URI used by the
           Certificate resource's keyVault.secretIdentifier. Resolve the vault explicitly when
           its name/resource group are known; otherwise keep the existing (URI-scoped) behaviour
           so other consumers of this construct are unaffected. */
        const { certificateKeyVaultName, certificateKeyVaultResourceGroupName, certificateKeyVaultSecretName } =
          this.props.apiManagement

        this.authorisationManager.createRoleAssignment(`${this.id}-kv-role`, this, {
          principalId: apimIdentity.apply(id => id?.principalId ?? ''),
          roleDefinitionId: this.authorisationManager.resolveRoleDefinitionId(
            this,
            RoleDefinitionId.KEY_VAULT_CERTIFICATE_USER
          ),
          principalType: PrincipalType.ServicePrincipal,
          scope:
            certificateKeyVaultName && certificateKeyVaultResourceGroupName
              ? (() => {
                  const certificateKeyVault = getVaultOutput(
                    { vaultName: certificateKeyVaultName, resourceGroupName: certificateKeyVaultResourceGroupName },
                    { parent: this }
                  )
                  return certificateKeyVaultSecretName
                    ? pulumi.interpolate`${certificateKeyVault.id}/secrets/${certificateKeyVaultSecretName}`
                    : certificateKeyVault.id
                })()
              : this.props.apiManagement.certificateKeyVaultId,
        })
      }
    }

    /* Register outputs for cross-stack consumption via StackReference.
       These keys must match what consuming stacks expect in getOutput() calls. */
    this.registerOutputs({
      apiId: this.api.id,
      apiName: this.api.name,
      apiResourceGroupName: this.api.resourceGroupName,
    })
  }

  /** Configure Azure Monitor custom autoscale for v2 API Management tiers. */
  protected createApiManagementAutoscale() {
    const apiManagementService = this.api.apim
    const autoscaleProps = this.props.apiManagementAutoscaling

    if (this.props.apiManagement.useExistingApiManagement || !apiManagementService || !autoscaleProps) return

    const configuredProfiles = autoscaleProps.profiles as unknown as
      Array<{ rules?: Array<Record<string, unknown>> }> | undefined
    const profiles = configuredProfiles?.map(profile => ({
      ...profile,
      rules: profile.rules?.map(rule =>
        _.merge({}, rule, {
          metricTrigger: {
            metricResourceUri: apiManagementService.id,
            metricResourceLocation: this.resourceGroup.location,
          },
        })
      ),
    }))

    this.apiManagementAutoscaleSetting = this.monitorManager.createMonitorAutoscaleSettings(
      `${this.id}-apim-autoscale`,
      this,
      {
        ..._.merge({}, autoscaleProps, { profiles }),
        name: `${this.id}-apim-autoscale`,
        enabled: autoscaleProps.enabled ?? true,
        location: this.resourceGroup.location,
        resourceGroupName: this.resourceGroup.name,
        targetResourceUri: apiManagementService.id,
      },
      { dependsOn: [apiManagementService] }
    )

    return this.apiManagementAutoscaleSetting
  }

  /**
   * @summary Method to create the Key Vault role assignment for the API Management identity
   */
  protected createNamespaceSecretRole() {
    if (this.props.apiManagement.useExistingApiManagement) return

    const apimIdentity = getApiManagementServiceOutput({
      serviceName: this.api.apim.name,
      resourceGroupName: this.resourceGroup.name,
    }).identity

    if (apimIdentity) {
      this.api.namedValueRoleAssignment = this.authorisationManager.createRoleAssignment(
        `${this.id}-key-vault-role-api-namespace`,
        this,
        {
          principalId: apimIdentity.apply(id => id?.principalId ?? ''),
          principalType: PrincipalType.ServicePrincipal,
          roleDefinitionId: this.authorisationManager.resolveRoleDefinitionId(
            this,
            RoleDefinitionId.KEY_VAULT_SECRETS_USER
          ),
          scope: this.api.authKeyVault.id,
        }
      )
    }
  }

  /**
   * @summary Method to create the namespace secret in Key Vault for Application Insights
   */
  protected createNamespaceSecret() {
    if (this.props.apiManagement.useExistingApiManagement) return

    this.api.namedValueSecret = this.keyVaultManager.createKeyVaultSecret(
      `${this.id}-key-vault-api-namespace-secret`,
      this,
      {
        vaultName: this.api.authKeyVault.name,
        secretName: pulumi.interpolate`${this.applicationInsights.name}-${this.id}-key`,
        resourceGroupName: this.props.apiAuthKeyVault.resourceGroupName,
        properties: {
          value: pulumi.secret(this.applicationInsights.instrumentationKey),
        },
      }
    )
  }

  /**
   * @summary Method to create the API Management subscription and store the key in Key Vault
   */
  protected createSubscriptionKeySecret() {
    if (this.props.apiManagement.useExistingApiManagement) return

    const apiManagementSubscription = this.apiManagementManager.createSubscription(this.id, this, {
      serviceName: this.api.apim.name,
      resourceGroupName: this.resourceGroup.name,
      displayName: 'all-apis',
      state: 'active',
      allowTracing: false,
      scope: '/apis',
    })

    /* Resolve the subscription's primary key through a double-async chain:
       first resolve the APIM/resource group/subscription names, then fetch
       the secrets from the Azure API to extract the primary key */
    const subscriptionKey = pulumi
      .all([this.api.apim.name, this.resourceGroup.name, apiManagementSubscription.name])
      .apply(([serviceName, resourceGroupName, subscriptionName]) =>
        listSubscriptionSecretsOutput({
          serviceName,
          resourceGroupName,
          sid: subscriptionName,
        }).apply(secrets => secrets.primaryKey ?? '')
      )

    this.keyVaultManager.createKeyVaultSecret(`${this.id}-key-vault-api-subscription-key-secret`, this, {
      vaultName: this.api.authKeyVault.name,
      secretName: `${this.id}-subscription-key`,
      resourceGroupName: this.props.apiAuthKeyVault.resourceGroupName,
      properties: {
        value: pulumi.secret(subscriptionKey),
      },
    })
  }

  /**
   * @summary Method to create the API Management logger with Application Insights integration
   */
  protected createApiManagementLogger() {
    if (this.props.apiManagement.useExistingApiManagement && !this.props.apiManagementDiagnosticAppInsights) return

    const apiAppNamedValue = this.apiManagementManager.createNamedValue(`${this.id}-am-nv`, this, {
      displayName: this.applicationInsights.name,
      resourceGroupName: this.resourceGroup.name,
      serviceName: this.api.apim.name,
      namedValueId: pulumi.interpolate`${this.applicationInsights.name}-key`,
      secret: true,
      keyVault: {
        secretIdentifier: this.api.namedValueSecret.properties.apply(p => p.secretUri),
      },
    })

    this.api.logger = this.apiManagementManager.createLogger(
      `${this.id}-am-logger`,
      this,
      {
        loggerId: this.applicationInsights.name,
        resourceGroupName: this.resourceGroup.name,
        serviceName: this.api.apim.name,
        resourceId: this.applicationInsights.id,
        loggerType: LoggerType.ApplicationInsights,
        credentials: {
          instrumentationKey: pulumi.interpolate`{{${apiAppNamedValue.displayName}}}`,
        },
      },
      { dependsOn: [apiAppNamedValue] }
    )
  }

  /**
   * @summary Method to create the API diagnostic settings for API Management
   */
  protected createApiDiagnostic() {
    if (this.props.apiManagement.useExistingApiManagement) return

    if (this.props.apiManagementDiagnosticAppInsights) {
      this.apiManagementManager.createApiDiagnostic(`${this.id}-all-apis-app-insights`, this, {
        ...this.props.apiManagementDiagnosticAppInsights,
        diagnosticId: 'applicationinsights',
        apiId: this.api.apim.id,
        resourceGroupName: this.resourceGroup.name,
        serviceName: this.api.apim.name,
        loggerId: this.api.logger.id,
      })
    }

    if (this.props.apiManagementDiagnosticAzMonitor) {
      this.apiManagementManager.createApiDiagnostic(`${this.id}-all-apis-az-monitor`, this, {
        ...this.props.apiManagementDiagnosticAzMonitor,
        diagnosticId: 'azuremonitor',
        apiId: this.api.apim.id,
        resourceGroupName: this.resourceGroup.name,
        serviceName: this.api.apim.name,
        loggerId: pulumi.interpolate`${this.api.apim.id}/loggers/azuremonitor`,
      })
    }
  }

  /**
   * @summary Method to create the Monitor diagnostic log settings for API Management
   */
  protected createDiagnosticLog() {
    if (this.props.apiManagement.useExistingApiManagement) return

    this.monitorManager.createMonitorDiagnosticSettings(`${this.id}-apim-diagnostic`, this, {
      ...this.props.apiManagementDiagnosticSettings,
      name: `${this.id}-api-management`,
      resourceUri: this.api.apim.id,
      workspaceId: this.commonLogAnalyticsWorkspace.id,
    })
  }

  /**
   * @summary Method to create the API Management certificate
   */
  protected createApiManagementCertificate() {
    if (!this.props.apiManagementCertificate || this.props.apiManagement.useExistingApiManagement) return

    this.apiManagementManager.createCertificate(
      `${this.id}-apim-certificate`,
      this,
      {
        ...this.props.apiManagementCertificate,
        resourceGroupName: this.api.resourceGroupName,
        serviceName: this.api.apim.name,
      },
      { parent: this, dependsOn: [this.api.apim] }
    )
  }
}
