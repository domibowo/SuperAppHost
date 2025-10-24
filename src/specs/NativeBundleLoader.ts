import { TurboModule, TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  readBundle(path: string): Promise<string>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('BundleLoader');
