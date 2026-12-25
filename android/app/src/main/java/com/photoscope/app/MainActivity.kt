package com.photoscope.app

import android.annotation.SuppressLint
import android.app.Activity
import android.app.Dialog
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.Bundle
import android.util.TypedValue
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.Window
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.webkit.CookieManager
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView

class MainActivity : Activity() {

    private lateinit var rootContainer: FrameLayout
    private lateinit var webView: WebView
    private lateinit var bridge: PhotoScopeBridge

    companion object {
        @Volatile
        var isActivityResumed: Boolean = false
        private const val REQ_POST_NOTIF = 5101
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.setDecorFitsSystemWindows(false)
        }

        webView = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#EEF4F8"))
            layoutParams = FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true
                allowFileAccess = true
                cacheMode = WebSettings.LOAD_DEFAULT
                textZoom = 100
            }
            webViewClient = object : WebViewClient() {
                override fun shouldOverrideUrlLoading(
                    view: WebView?,
                    request: WebResourceRequest?
                ): Boolean {
                    val uri = request?.url ?: return false
                    val scheme = uri.scheme?.lowercase() ?: ""
                    if (scheme == "http" || scheme == "https") {
                        startActivity(Intent(Intent.ACTION_VIEW, uri))
                        return true
                    }
                    return false
                }
            }
        }

        rootContainer = FrameLayout(this).apply {
            setBackgroundColor(Color.parseColor("#CCE0EC"))
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            addView(webView)
        }
        installSystemBarInsets(rootContainer)

        bridge = PhotoScopeBridge(this, webView)
        webView.addJavascriptInterface(bridge, "PhotoScopeNative")
        setContentView(rootContainer)
        applySystemBarTheme(false)
        webView.loadUrl("file:///android_asset/www/index.html")
    }

    override fun onResume() {
        super.onResume()
        isActivityResumed = true
        ScanForegroundService.clearDoneNotification(this)
        bridge.attachAsActive()
        if (::webView.isInitialized) {
            webView.post {
                webView.evaluateJavascript(
                    "window.__onPhotoScopeResume && window.__onPhotoScopeResume();",
                    null
                )
            }
        }
    }

    override fun onPause() {
        isActivityResumed = false
        super.onPause()
    }

    fun ensureNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= 33) {
            runOnUiThread {
                try {
                    val perm = "android.permission.POST_NOTIFICATIONS"
                    if (checkSelfPermission(perm) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
                        val prefs = getSharedPreferences("photoscope_prefs", MODE_PRIVATE)
                        if (!prefs.getBoolean("asked_notif_perm", false)) {
                            prefs.edit().putBoolean("asked_notif_perm", true).apply()
                            requestPermissions(arrayOf(perm), REQ_POST_NOTIF)
                        }
                    }
                } catch (_: Exception) {}
            }
        }
    }

    fun openExternalBrowserUrl(urlStr: String) {
        val clean = urlStr.trim()
        if (!clean.startsWith("http://", ignoreCase = true) && !clean.startsWith("https://", ignoreCase = true)) {
            return
        }
        runOnUiThread {
            try {
                val intent = Intent(Intent.ACTION_VIEW, android.net.Uri.parse(clean))
                startActivity(intent)
            } catch (_: Exception) {
                // Ignore if no browser handler is installed
            }
        }
    }

    private fun getFallbackStatusBarHeight(): Int {
        val resId = resources.getIdentifier("status_bar_height", "dimen", "android")
        if (resId > 0) {
            val px = resources.getDimensionPixelSize(resId)
            if (px > 0) return px
        }
        return TypedValue.applyDimension(
            TypedValue.COMPLEX_UNIT_DIP,
            28f,
            resources.displayMetrics
        ).toInt()
    }

    private fun installSystemBarInsets(target: View) {
        val fallbackTop = getFallbackStatusBarHeight()
        target.setPadding(0, fallbackTop, 0, 0)

        target.setOnApplyWindowInsetsListener { v, insets ->
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                val visible = insets.getInsets(
                    WindowInsets.Type.systemBars() or
                        WindowInsets.Type.displayCutout() or
                        WindowInsets.Type.ime()
                )
                val stableTop = insets.getInsetsIgnoringVisibility(
                    WindowInsets.Type.statusBars() or WindowInsets.Type.displayCutout()
                ).top
                val topInset = maxOf(visible.top, stableTop, fallbackTop)
                v.setPadding(visible.left, topInset, visible.right, visible.bottom)
                WindowInsets.CONSUMED
            } else {
                @Suppress("DEPRECATION")
                val topInset = maxOf(insets.systemWindowInsetTop, fallbackTop)
                @Suppress("DEPRECATION")
                v.setPadding(
                    insets.systemWindowInsetLeft,
                    topInset,
                    insets.systemWindowInsetRight,
                    insets.systemWindowInsetBottom
                )
                @Suppress("DEPRECATION")
                insets.consumeSystemWindowInsets()
            }
        }

        if (target.isAttachedToWindow) {
            target.requestApplyInsets()
        } else {
            target.addOnAttachStateChangeListener(object : View.OnAttachStateChangeListener {
                override fun onViewAttachedToWindow(v: View) {
                    v.removeOnAttachStateChangeListener(this)
                    v.requestApplyInsets()
                }

                override fun onViewDetachedFromWindow(v: View) {}
            })
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    fun openUnsplashLiveStatsDialog() {
        runOnUiThread {
            val dialog = Dialog(this, android.R.style.Theme_DeviceDefault_Light_NoActionBar)
            dialog.requestWindowFeature(Window.FEATURE_NO_TITLE)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                dialog.window?.setDecorFitsSystemWindows(false)
            }

            val root = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                setBackgroundColor(Color.WHITE)
                layoutParams = ViewGroup.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.MATCH_PARENT
                )
            }
            installSystemBarInsets(root)

            val dp = { v: Int ->
                TypedValue.applyDimension(
                    TypedValue.COMPLEX_UNIT_DIP,
                    v.toFloat(),
                    resources.displayMetrics
                ).toInt()
            }

            val header = LinearLayout(this).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                setPadding(dp(14), dp(10), dp(14), dp(10))
                setBackgroundColor(Color.WHITE)
            }

            val titleView = TextView(this).apply {
                text = "Sign in & open Stats, then tap Import"
                setTextColor(Color.parseColor("#111111"))
                setTextSize(TypedValue.COMPLEX_UNIT_SP, 13.5f)
                typeface = Typeface.create("sans-serif-medium", Typeface.NORMAL)
                layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)
            }

            val closeBtn = Button(this).apply {
                text = "Close"
                isAllCaps = false
                setTextColor(Color.parseColor("#767676"))
                setTextSize(TypedValue.COMPLEX_UNIT_SP, 13f)
                background = GradientDrawable().apply {
                    setColor(Color.WHITE)
                    cornerRadius = dp(6).toFloat()
                    setStroke(dp(1), Color.parseColor("#D1D1D1"))
                }
                setPadding(dp(12), dp(6), dp(12), dp(6))
                minHeight = 0
                minimumHeight = 0
            }

            val importBtn = Button(this).apply {
                text = "Import Live Stats"
                isAllCaps = false
                setTextColor(Color.WHITE)
                setTextSize(TypedValue.COMPLEX_UNIT_SP, 13f)
                background = GradientDrawable().apply {
                    setColor(Color.parseColor("#111111"))
                    cornerRadius = dp(6).toFloat()
                }
                setPadding(dp(14), dp(6), dp(14), dp(6))
                minHeight = 0
                minimumHeight = 0
                layoutParams = LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.WRAP_CONTENT,
                    ViewGroup.LayoutParams.WRAP_CONTENT
                ).apply {
                    marginStart = dp(8)
                }
            }

            val divider = View(this).apply {
                setBackgroundColor(Color.parseColor("#E5E5E5"))
                layoutParams = LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(1))
            }

            val authWebView = WebView(this).apply {
                layoutParams = LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    0,
                    1f
                )
                settings.apply {
                    javaScriptEnabled = true
                    domStorageEnabled = true
                    databaseEnabled = true
                    userAgentString =
                        "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36"
                }
                webViewClient = WebViewClient()
            }

            CookieManager.getInstance().setAcceptCookie(true)
            CookieManager.getInstance().setAcceptThirdPartyCookies(authWebView, true)

            closeBtn.setOnClickListener {
                authWebView.destroy()
                dialog.dismiss()
            }

            importBtn.setOnClickListener {
                importBtn.isEnabled = false
                importBtn.text = "Importing…"
                val extractJs = """
                    (function() {
                      var photos = [];
                      document.querySelectorAll('img[alt], a[href*="/photos/"]').forEach(function(el) {
                        if (photos.length >= 24) return;
                        var alt = (el.getAttribute && el.getAttribute('alt')) || (el.innerText || '').trim();
                        if (alt && alt.length > 4) photos.push({ description: alt.slice(0, 220) });
                      });
                      return JSON.stringify({
                        url: location.href,
                        title: document.title || '',
                        photos: photos,
                        bodyText: (document.body ? document.body.innerText : '').replace(/\s+/g, ' ').trim().slice(0, 9000)
                      });
                    })();
                """.trimIndent()

                authWebView.evaluateJavascript(extractJs) { rawResult ->
                    authWebView.destroy()
                    dialog.dismiss()
                    bridge.importAuthenticatedUnsplashStats(rawResult ?: "")
                }
            }

            header.addView(titleView)
            header.addView(closeBtn)
            header.addView(importBtn)
            root.addView(header)
            root.addView(divider)
            root.addView(authWebView)

            dialog.setContentView(root)
            dialog.show()
            authWebView.loadUrl("https://unsplash.com/account/stats")
        }
    }

    fun applySystemBarTheme(isDark: Boolean) {
        runOnUiThread {
            val statusColor = if (isDark) Color.parseColor("#0E1722") else Color.parseColor("#CCE0EC")
            val navColor = if (isDark) Color.parseColor("#0B121B") else Color.parseColor("#F4F7FA")
            val canvasColor = if (isDark) Color.parseColor("#0E1722") else Color.parseColor("#EEF4F8")
            @Suppress("DEPRECATION")
            window.statusBarColor = statusColor
            @Suppress("DEPRECATION")
            window.navigationBarColor = navColor
            window.decorView.setBackgroundColor(statusColor)
            if (this::rootContainer.isInitialized) {
                rootContainer.setBackgroundColor(statusColor)
            }
            if (this::webView.isInitialized) {
                webView.setBackgroundColor(canvasColor)
            }

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                val controller = window.insetsController
                val mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS or
                    WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS
                controller?.setSystemBarsAppearance(if (isDark) 0 else mask, mask)
            } else {
                @Suppress("DEPRECATION")
                var flags = window.decorView.systemUiVisibility
                @Suppress("DEPRECATION")
                flags = if (isDark) {
                    flags and View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR.inv()
                } else {
                    flags or View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
                }
                @Suppress("DEPRECATION")
                window.decorView.systemUiVisibility = flags
            }
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (this::webView.isInitialized && webView.canGoBack()) {
            webView.goBack()
        } else {
            @Suppress("DEPRECATION")
            super.onBackPressed()
        }
    }
}
