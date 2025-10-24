import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();

export const getBundleMeta = (key: string) => {
  const value = storage.getString(`meta:${key}`);
  return value ? JSON.parse(value) : null;
};

export const setBundleMeta = (key: string, meta: any) => {
  storage.set(`meta:${key}`, JSON.stringify(meta));
};

export const saveBundle = (key: string, code: string) => {
  storage.set(`bundle:${key}`, code);
};

export const getBundle = (key: string) => storage.getString(`bundle:${key}`);
