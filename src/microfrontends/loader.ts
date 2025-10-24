// src/microfrontends/loader.ts
import RNBlobUtil from 'react-native-blob-util';
import { getBundleMeta, setBundleMeta } from './storage';
import { moduleRegistry } from './registry';
import BundleLoader from '@/specs/NativeBundleLoader';

/**
 * Load microfrontend bundle:
 * - Cek cache di MMKV/storage
 * - Kalau gak ada, download dari URL
 * - Simpan di local file
 * - Baca isi file via TurboModule
 */
export const loadMicrofrontend = async (id: string): Promise<string> => {
  const moduleInfo = moduleRegistry[id];
  if (!moduleInfo) throw new Error(`Module ${id} not found`);

  // 🔍 cek cache meta (misalnya file path disimpan di MMKV)
  const meta = await getBundleMeta(id);
  if (meta?.path) {
    try {
      const cached = await BundleLoader.readBundle(meta.path);
      if (cached) return cached;
    } catch {
      console.warn(`Failed to load cached bundle for ${id}, refetching...`);
    }
  }

  // 🌐 download bundle baru
  const downloadPath = `${RNBlobUtil.fs.dirs.DocumentDir}/${id}.bundle`;
  const res = await RNBlobUtil.config({ path: downloadPath }).fetch('GET', moduleInfo.url);

  if (res.info().status !== 200) throw new Error(`Failed to download ${id}`);

  // 💾 simpan path ke storage/meta
  setBundleMeta(id, { path: downloadPath, lastUpdated: Date.now() });

  // 📖 baca bundle via TurboModule (Hermes-safe)
  const jsCode = await BundleLoader.readBundle(downloadPath);

  return jsCode;
};
