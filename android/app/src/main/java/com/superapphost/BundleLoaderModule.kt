package com.superapphost

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import java.io.File
import java.io.FileInputStream
import java.io.IOException
import com.superapphost.NativeBundleLoaderSpec

class BundleLoaderModule(reactContext: ReactApplicationContext) :
  NativeBundleLoaderSpec(reactContext) {

  companion object {
    const val NAME = "BundleLoader"
  }

  override fun readBundle(path: String, promise: Promise) {
    try {
      val file = File(path)
      if (!file.exists()) {
        promise.reject("ENOENT", "File not found: $path")
        return
      }

      val bytes = FileInputStream(file).use { it.readBytes() }
      promise.resolve(String(bytes))
    } catch (e: IOException) {
      promise.reject("EIO", e.message, e)
    }
  }
}
