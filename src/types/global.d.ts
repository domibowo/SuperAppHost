declare var global: {
  HermesInternal?: {
    compileAndRun?: (code: string) => any;
  };
} & typeof globalThis;
