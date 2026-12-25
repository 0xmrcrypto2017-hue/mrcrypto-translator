# Keep WebView JavaScript bridge methods
-keepclassmembers class com.mrcrypto.translator.MainActivity$AndroidBridge {
    @android.webkit.JavascriptInterface <methods>;
}
