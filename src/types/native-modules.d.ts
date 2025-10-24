import 'react-native';

declare module 'react-native' {
  interface NativeModulesStatic {
    BundleLoader?: {
      /**
       * Baca file bundle dari path, return isi script sebagai string.
       */
      readBundle: (filePath: string) => Promise<string>;
    };
  }
}
