plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.photoscope.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.photoscope.app"
        minSdk = 26
        targetSdk = 35
        versionCode = 12
        versionName = "1.7.2"
    }

    signingConfigs {
        create("release") {
            val keystoreFile = file("photoscope-release.jks")
            if (keystoreFile.exists()) {
                storeFile = keystoreFile
                storePassword = System.getenv("PHOTOSCOPE_KEYSTORE_PASS") ?: "photoscope2026"
                keyAlias = "photoscope"
                keyPassword = System.getenv("PHOTOSCOPE_KEY_PASS") ?: "photoscope2026"
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("release")
        }
        debug {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    // Pure minimal Android platform SDK (zero third-party bloat)
}

val syncWebAssets by tasks.registering(Exec::class) {
    workingDir = rootProject.projectDir.parentFile
    commandLine("node", "scripts/sync-android-assets.mjs")
}

tasks.named("preBuild") {
    dependsOn(syncWebAssets)
}

// Automatic Google Drive upload hook on assembleRelease / assembleDebug
tasks.matching { it.name == "assembleRelease" || it.name == "assembleDebug" }.configureEach {
    doLast {
        val skipUpload = System.getenv("SKIP_DRIVE_UPLOAD") == "1"
        if (!skipUpload) {
            try {
                exec {
                    workingDir = rootProject.projectDir.parentFile
                    commandLine("node", "scripts/upload-apk-to-drive.mjs", "--force")
                }
            } catch (e: Exception) {
                logger.warn("Google Drive auto-upload skipped or failed: ${e.message}")
            }
        }
    }
}
