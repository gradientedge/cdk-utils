import * as pulumi from '@pulumi/pulumi'
import { afterEach, describe, expect, test } from 'vitest'
import { AzureLocation, CommonAzureStack, CommonAzureStackProps } from '../../src/index.js'

interface TestAzureStackProps extends CommonAzureStackProps {
  logLevel?: string
  deploymentTier?: string
  customConfig?: { enabled?: boolean; mode?: string; targets?: string[] }
  customTarget?: string
}

const testStackProps: any = {
  domainName: 'gradientedge.io',
  features: {},
  name: 'test-azure-stack',
  resourceGroupName: 'test-rg',
  skipStageForARecords: false,
  stage: 'tst',
  stageContextPath: 'packages/azure/test/common/env',
}

class TestAzureStack extends CommonAzureStack {
  declare props: TestAzureStackProps

  constructor(name: string, props: TestAzureStackProps) {
    super(name, props)
  }
}

pulumi.runtime.setMocks({
  newResource: (args: pulumi.runtime.MockResourceArgs) => {
    return {
      id: `${args.name}-id`,
      state: { ...args.inputs },
    }
  },
  call: (args: pulumi.runtime.MockCallArgs) => {
    return args.inputs
  },
})
const baseContexts = ['packages/azure/test/common/config/base.json']

pulumi.runtime.setAllConfig({
  'project:stage': 'tst',
  'project:stageContextPath': testStackProps.stageContextPath,
  'project:location': 'uksouth',
  'project:extraContexts': JSON.stringify(baseContexts),
  'project:regionContextPath': 'packages/azure/test/common/region',
  'project:stageRegionContextPath': 'packages/azure/test/common/env-region',
})

const stack = new TestAzureStack('test-stack-stage-region', {
  ...testStackProps,
  extraContexts: baseContexts,
})

describe('CommonAzureStack - Stage-Region Context Hierarchy', () => {
  test('stage-region > stage > region > base: logLevel set in all layers, stage-region wins', () => {
    // base(base.json)='error', region(uksouth.json)='warn', stage(tst.json)='debug', stage-region(tst.uksouth.json)='trace'
    expect(stack.props.logLevel).toEqual('trace')
  })

  test('stage-region > region: resourcePrefix overridden by stage-region', () => {
    // base(base.json)='ge', region(uksouth.json)='ge-uksouth', stage-region(tst.uksouth.json)='ge-dev-uksouth'
    expect(stack.props.resourcePrefix).toEqual('ge-dev-uksouth')
  })

  test('base only: globalPrefix set only in base, survives through all layers', () => {
    expect(stack.props.globalPrefix).toEqual('gradientedge')
  })

  test('region only: locationConfig set only in region, survives through stage and stage-region', () => {
    expect(stack.props.location).toEqual(AzureLocation.UKSouth)
    expect(stack.props.locationConfig).toEqual({
      uksouth: { id: 'uksouth', name: 'UK South' },
    })
  })

  test('stage > region but stage-region does not set subDomain: stage value survives', () => {
    // region(uksouth.json)='uk', stage(tst.json)='tst', stage-region does not set subDomain → stage wins
    expect(stack.props.subDomain).toEqual('tst')
  })
})

describe('CommonAzureStack - Stage-Region Context - Graceful Handling', () => {
  test('missing stage-region file is silently skipped', () => {
    pulumi.runtime.setAllConfig({
      'project:stage': 'prd',
      'project:stageContextPath': testStackProps.stageContextPath,
      'project:location': 'uksouth',
      'project:extraContexts': JSON.stringify(baseContexts),
      'project:regionContextPath': 'packages/azure/test/common/region',
      'project:stageRegionContextPath': 'packages/azure/test/common/env-region',
    })

    // no prd.uksouth.json exists → stage-region layer skipped, no prd.json → stage layer skipped
    const prdStack = new TestAzureStack('test-stack-no-stage-region', {
      ...testStackProps,
      extraContexts: baseContexts,
      stage: 'prd',
    })
    expect(prdStack.props.resourcePrefix).toEqual('ge-uksouth')
    expect(prdStack.props.location).toEqual(AzureLocation.UKSouth)
  })
})

describe('CommonAzureStack - DR configuration', () => {
  const originalIsDr = process.env.IS_DR

  class SecondaryTestStack extends TestAzureStack {
    protected determineStageContexts() {
      return { deploymentTier: 'primary', customConfig: { enabled: true, mode: 'active', targets: ['a', 'b'] } }
    }

    protected determineRegionContexts() {
      return {}
    }

    protected determineStageRegionContexts(): Record<string, unknown> {
      return { dr: { deploymentTier: 'secondary', customConfig: { mode: 'passive', targets: ['c'] } } }
    }
  }

  class MissingSecondaryTestStack extends SecondaryTestStack {
    protected determineStageRegionContexts() {
      return {}
    }
  }

  class StageConfiguredDrStack extends MissingSecondaryTestStack {
    protected determineStageContexts() {
      return {
        ...super.determineStageContexts(),
        dr: { customTarget: 'secondary', customConfig: { mode: 'passive', targets: ['c'] } },
      }
    }
  }

  class OverlappingLocationStack extends TestAzureStack {
    protected determineStageContexts() {
      return {
        locationConfig: { uksouth: { name: 'amer', id: 'em2s', locales: ['ca'], amerOnly: true } },
        dr: { locationConfig: { uksouth: { name: 'emea', id: 'em2s', locales: ['gb', 'ie'] } } },
      }
    }

    protected determineRegionContexts() {
      return {}
    }

    protected determineStageRegionContexts() {
      return {}
    }
  }

  const makeStack = () =>
    new SecondaryTestStack('test-secondary', {
      name: 'test-secondary',
      stage: 'qa2',
      location: AzureLocation.UKSouth,
    })

  describe('CommonAzureStack - paired DR stage-region configuration', () => {
    const originalIsDr = process.env.IS_DR
    const originalLocation = process.env.LOCATION
    const originalStage = process.env.STAGE
    const originalConfig = { ...pulumi.runtime.allConfig() }

    function makeStack(
      target: string,
      primaryLocation?: string,
      primaryLocations?: Record<string, string>,
      stagePrimaryLocations?: Record<string, string>
    ) {
      process.env.STAGE = 'tst'
      process.env.LOCATION = target
      pulumi.runtime.setAllConfig({
        'project:stage': 'tst',
        'project:location': target,
        'project:stageRegionContextPath': 'packages/azure/test/common/env-region',
        ...(primaryLocation === undefined ? {} : { 'project:drPrimaryLocation': primaryLocation }),
        ...(primaryLocations === undefined ? {} : { 'project:drPrimaryLocations': JSON.stringify(primaryLocations) }),
      })
      class PairedStack extends TestAzureStack {
        protected determineStageContexts() {
          return {
            locationConfig: { uksouth: { name: 'UK South', id: 'primary' } },
            dr: {
              locationConfig: { [target]: { name: target, id: 'dr' } },
              ...(stagePrimaryLocations === undefined ? {} : { drPrimaryLocations: stagePrimaryLocations }),
            },
          }
        }

        protected determineRegionContexts() {
          return {}
        }
      }
      return new PairedStack(`test-paired-${target}`, { ...testStackProps })
    }

    afterEach(() => {
      pulumi.runtime.setAllConfig(originalConfig)
      if (originalIsDr === undefined) delete process.env.IS_DR
      else process.env.IS_DR = originalIsDr
      if (originalLocation === undefined) delete process.env.LOCATION
      else process.env.LOCATION = originalLocation
      if (originalStage === undefined) delete process.env.STAGE
      else process.env.STAGE = originalStage
    })

    test('inherits the explicitly configured primary location override', () => {
      process.env.IS_DR = 'true'
      const stack = makeStack('francecentral', 'westus2')
      expect(stack.props.resourcePrefix).toBe('westus2-primary')
      expect(stack.props.drPrimaryLocation).toBe('westus2')
      expect(stack.props.locationConfig).toEqual({ francecentral: { name: 'francecentral', id: 'dr' } })
    })

    test('avoids the target location primary file and applies its distinct DR override', () => {
      process.env.IS_DR = 'true'
      const stack = makeStack('uksouth', 'westeurope')
      expect(stack.props.resourcePrefix).toBe('westeurope-primary')
      expect(stack.props.deploymentTier).toBe('target-location-dr')
      expect(stack.props.customTarget).toBe('primary-region')
      expect(stack.props.locationConfig).toEqual({ uksouth: { name: 'uksouth', id: 'dr' } })
    })

    test('retains existing behavior when inheritance is disabled or deployment is primary', () => {
      process.env.IS_DR = 'true'
      expect(makeStack('uksouth').props.resourcePrefix).toBe('ge-dev-uksouth')
      process.env.IS_DR = 'false'
      const primary = makeStack('uksouth', 'westeurope')
      expect(primary.props.resourcePrefix).toBe('ge-dev-uksouth')
      expect(primary.props.deploymentTier).toBeUndefined()
      expect(primary.props.drPrimaryLocation).toBeUndefined()
    })

    test('skips primary region inheritance when no stage-region context path is configured', () => {
      process.env.IS_DR = 'true'
      process.env.STAGE = 'tst'
      process.env.LOCATION = 'francecentral'
      pulumi.runtime.setAllConfig({
        'project:stage': 'tst',
        'project:location': 'francecentral',
        'project:drPrimaryLocation': 'westus2',
      })
      const stack = new TestAzureStack('test-no-stage-region-path', { ...testStackProps })
      expect(stack.props.isDr).toBe(true)
      expect(stack.props.resourcePrefix).toBeUndefined()
    })

    test('selects primary overrides from a target-location mapping and applies target DR overrides', () => {
      process.env.IS_DR = 'true'
      const locations = { francecentral: 'westus2', uksouth: 'westeurope' }
      expect(makeStack('francecentral', undefined, locations).props.resourcePrefix).toBe('westus2-primary')
      const stack = makeStack('uksouth', undefined, locations)
      expect(stack.props.resourcePrefix).toBe('westeurope-primary')
      expect(stack.props.drPrimaryLocation).toBe('westeurope')
      expect(stack.props.deploymentTier).toBe('target-location-dr')
    })

    test('reads explicit mappings from the environment DR context', () => {
      process.env.IS_DR = 'true'
      const locations = { francecentral: 'westus2', uksouth: 'westeurope' }
      const stack = makeStack('uksouth', undefined, undefined, locations)
      expect(stack.props.resourcePrefix).toBe('westeurope-primary')
      expect(stack.props.drPrimaryLocation).toBe('westeurope')
      expect(stack.props).toHaveProperty('drPrimaryLocations', locations)
      expect(stack.props.deploymentTier).toBe('target-location-dr')
      expect(makeStack('francecentral', undefined, undefined, locations).props.resourcePrefix).toBe('westus2-primary')
      process.env.IS_DR = 'false'
      expect(makeStack('uksouth', undefined, undefined, locations).props.resourcePrefix).toBe('ge-dev-uksouth')
    })

    test('allows Pulumi config to override environment DR mappings', () => {
      process.env.IS_DR = 'true'
      const locations = { uksouth: 'westeurope' }
      const explicit = makeStack('uksouth', 'westus2', undefined, locations)
      expect(explicit.props.resourcePrefix).toBe('westus2-primary')
      expect(explicit.props.drPrimaryLocation).toBe('westus2')
      const mapping = makeStack('uksouth', undefined, { uksouth: 'westus2' }, locations)
      expect(mapping.props.resourcePrefix).toBe('westus2-primary')
      expect(mapping.props.drPrimaryLocation).toBe('westus2')
    })

    test('lets an explicit primary location override the mapping and ignores the mapping in primary deployments', () => {
      const locations = { francecentral: 'westus2', uksouth: 'westeurope' }
      process.env.IS_DR = 'true'
      expect(makeStack('uksouth', 'westus2', locations).props.resourcePrefix).toBe('westus2-primary')
      process.env.IS_DR = 'false'
      expect(makeStack('uksouth', undefined, locations).props.resourcePrefix).toBe('ge-dev-uksouth')
    })
  })

  afterEach(() => {
    if (originalIsDr === undefined) delete process.env.IS_DR
    else process.env.IS_DR = originalIsDr
  })

  test('keeps the normal context for primary deployments', () => {
    process.env.IS_DR = 'false'
    const stack = makeStack()
    expect(stack.props.isDr).toBe(false)
    expect(stack.props.deploymentTier).toBe('primary')
    expect(stack.props.customConfig).toEqual({ enabled: true, mode: 'active', targets: ['a', 'b'] })
  })

  test('merges the arbitrary DR context on secondary deployments', () => {
    process.env.IS_DR = 'true'
    const stack = makeStack()
    expect(stack.props.isDr).toBe(true)
    expect(stack.props.deploymentTier).toBe('secondary')
    expect(stack.props.customConfig).toEqual({ mode: 'passive', targets: ['c'] })
  })

  test('allows DR without an overlay', () => {
    process.env.IS_DR = 'true'
    const stack = new MissingSecondaryTestStack('test-missing-secondary', {
      name: 'test-missing-secondary',
      stage: 'qa2',
      location: AzureLocation.UKSouth,
    })
    expect(stack.props.isDr).toBe(true)
    expect(stack.props.deploymentTier).toBe('primary')
  })

  test('applies client-defined DR data in the stage context', () => {
    process.env.IS_DR = 'true'
    const stack = new StageConfiguredDrStack('test-stage-dr', {
      name: 'test-stage-dr',
      stage: 'qa2',
      location: AzureLocation.UKSouth,
    })
    expect(stack.props.customTarget).toEqual('secondary')
    expect(stack.props.customConfig).toEqual({ mode: 'passive', targets: ['c'] })
  })

  test('replaces overlapping primary location settings with DR settings', () => {
    const stackProps = { name: 'test-overlap', stage: 'qa2', location: AzureLocation.UKSouth }
    process.env.IS_DR = 'false'
    const primary = new OverlappingLocationStack('test-overlap-primary', stackProps)
    expect(primary.props.locationConfig?.uksouth).toEqual({
      name: 'amer',
      id: 'em2s',
      locales: ['ca'],
      amerOnly: true,
    })
    process.env.IS_DR = 'true'
    const dr = new OverlappingLocationStack('test-overlap-dr', stackProps)
    expect(dr.props.locationConfig?.uksouth).toEqual({ name: 'emea', id: 'em2s', locales: ['gb', 'ie'] })
  })

  test('treats a DR flag other than true as primary', () => {
    process.env.IS_DR = 'yes'
    const stack = makeStack()
    expect(stack.props.isDr).toBe(false)
    expect(stack.props.deploymentTier).toBe('primary')
  })
})
