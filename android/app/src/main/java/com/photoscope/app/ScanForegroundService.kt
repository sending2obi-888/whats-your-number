package com.photoscope.app

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import android.os.PowerManager

class ScanForegroundService : Service() {

    private var wakeLock: PowerManager.WakeLock? = null

    companion object {
        private const val CHANNEL_PROGRESS = "photoscope_bg_scan"
        private const val CHANNEL_DONE = "photoscope_bg_done"
        const val NOTIF_ID_PROGRESS = 4101
        const val NOTIF_ID_DONE = 4102

        private const val ACTION_START_OR_UPDATE = "com.photoscope.app.BG_SCAN_UPDATE"
        private const val ACTION_FINISH = "com.photoscope.app.BG_SCAN_FINISH"
        private const val EXTRA_PHASE = "phase"
        private const val EXTRA_OK = "ok"
        private const val EXTRA_SUMMARY = "summary"

        fun startOrUpdate(context: Context, phaseText: String) {
            try {
                val appCtx = context.applicationContext
                val intent = Intent(appCtx, ScanForegroundService::class.java).apply {
                    action = ACTION_START_OR_UPDATE
                    putExtra(EXTRA_PHASE, phaseText)
                }
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    appCtx.startForegroundService(intent)
                } else {
                    appCtx.startService(intent)
                }
            } catch (_: Exception) {
                // Safe fallback if OS restricts foreground start from background state
            }
        }

        fun finish(context: Context, ok: Boolean, summaryText: String) {
            try {
                val appCtx = context.applicationContext
                val intent = Intent(appCtx, ScanForegroundService::class.java).apply {
                    action = ACTION_FINISH
                    putExtra(EXTRA_OK, ok)
                    putExtra(EXTRA_SUMMARY, summaryText)
                }
                appCtx.startService(intent)
            } catch (_: Exception) {
                // Ignore if service already stopped
            }
        }

        fun clearDoneNotification(context: Context) {
            try {
                val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as? NotificationManager
                nm?.cancel(NOTIF_ID_DONE)
            } catch (_: Exception) {}
        }
    }

    override fun onCreate() {
        super.onCreate()
        ensureNotificationChannels()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val action = intent?.action ?: ACTION_START_OR_UPDATE
        if (action == ACTION_FINISH) {
            val ok = intent?.getBooleanExtra(EXTRA_OK, true) ?: true
            val summary = intent?.getStringExtra(EXTRA_SUMMARY)
                ?: if (ok) "Tap to view your completed photo analytics report." else "Tap to review scan status."
            releaseWakeLock()
            if (!MainActivity.isActivityResumed) {
                postCompletionNotification(ok, summary)
            }
            try {
                stopForeground(STOP_FOREGROUND_REMOVE)
            } catch (_: Exception) {}
            stopSelf()
            return START_NOT_STICKY
        }

        val phase = intent?.getStringExtra(EXTRA_PHASE)
            ?: "Scanning photo view counts & keywords in the background…"
        acquireTimedWakeLock()
        val notif = buildProgressNotification(phase)
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                startForeground(
                    NOTIF_ID_PROGRESS,
                    notif,
                    ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC
                )
            } else {
                startForeground(NOTIF_ID_PROGRESS, notif)
            }
        } catch (_: Exception) {
            // Keep service alive even if foreground promotion was deferred
        }
        return START_STICKY
    }

    override fun onDestroy() {
        releaseWakeLock()
        super.onDestroy()
    }

    override fun onBind(intent: Intent?): IBinder? = null

    private fun acquireTimedWakeLock() {
        try {
            if (wakeLock?.isHeld == true) return
            val pm = getSystemService(Context.POWER_SERVICE) as? PowerManager ?: return
            wakeLock = pm.newWakeLock(
                PowerManager.PARTIAL_WAKE_LOCK,
                "WhatsYourNumber::BackgroundScanLock"
            ).apply {
                setReferenceCounted(false)
                acquire(4 * 60 * 1000L)
            }
        } catch (_: Exception) {}
    }

    private fun releaseWakeLock() {
        try {
            if (wakeLock?.isHeld == true) {
                wakeLock?.release()
            }
        } catch (_: Exception) {
        } finally {
            wakeLock = null
        }
    }

    private fun ensureNotificationChannels() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as? NotificationManager ?: return

        val progressChannel = NotificationChannel(
            CHANNEL_PROGRESS,
            "Background Photo Scans",
            NotificationManager.IMPORTANCE_LOW
        ).apply {
            description = "Shows live progress while What's Your Number scans photo analytics in the background"
            setShowBadge(false)
        }
        val doneChannel = NotificationChannel(
            CHANNEL_DONE,
            "Completed Photo Scans",
            NotificationManager.IMPORTANCE_DEFAULT
        ).apply {
            description = "Notifies you when a background photo analytics scan finishes while you are away"
        }
        nm.createNotificationChannel(progressChannel)
        nm.createNotificationChannel(doneChannel)
    }

    private fun createLaunchPendingIntent(): PendingIntent {
        val openIntent = Intent(this, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        val piFlags = PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        return PendingIntent.getActivity(this, 0, openIntent, piFlags)
    }

    private fun buildProgressNotification(phaseText: String): Notification {
        val builder = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            Notification.Builder(this, CHANNEL_PROGRESS)
        } else {
            @Suppress("DEPRECATION")
            Notification.Builder(this)
        }
        return builder
            .setSmallIcon(android.R.drawable.stat_notify_sync)
            .setContentTitle("What's Your Number — Scanning")
            .setContentText(phaseText)
            .setStyle(Notification.BigTextStyle().bigText(phaseText))
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setProgress(0, 0, true)
            .setContentIntent(createLaunchPendingIntent())
            .build()
    }

    private fun postCompletionNotification(ok: Boolean, summaryText: String) {
        try {
            val nm = getSystemService(Context.NOTIFICATION_SERVICE) as? NotificationManager ?: return
            val builder = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                Notification.Builder(this, CHANNEL_DONE)
            } else {
                @Suppress("DEPRECATION")
                Notification.Builder(this)
            }
            val notif = builder
                .setSmallIcon(
                    if (ok) android.R.drawable.stat_sys_download_done
                    else android.R.drawable.stat_notify_error
                )
                .setContentTitle(
                    if (ok) "What's Your Number — Report Ready"
                    else "What's Your Number — Scan Finished"
                )
                .setContentText(summaryText)
                .setStyle(Notification.BigTextStyle().bigText(summaryText))
                .setAutoCancel(true)
                .setContentIntent(createLaunchPendingIntent())
                .build()
            nm.notify(NOTIF_ID_DONE, notif)
        } catch (_: Exception) {}
    }
}
