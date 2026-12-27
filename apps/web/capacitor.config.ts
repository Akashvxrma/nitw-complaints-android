/// <reference types="@capacitor/splash-screen" />
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.github.akashvxrma.nitwcomplaints',
  appName: 'Hostel Complaints',
  webDir: 'dist',
  // Native logs include cookie values and plugin arguments. 'debug' keeps them out of release builds.
  loggingBehavior: 'debug',
  plugins: {
    // startShell() (src/native/shell.ts) hides the splash once the first page is drawn. Its look is in res/values/styles.xml.
    SplashScreen: { launchAutoHide: false },
    // Matches viewport-fit=cover in index.html. 'native' keeps env(safe-area-inset-*) right, and pads the webview itself
    // on WebView older than 140, where those values are wrong. Keyboard.resizeOnFullScreen must stay unset with this;
    // the Keyboard plugin's other options are for iOS only.
    SystemBars: { insetsHandling: 'native', initialViewportFitValueHint: 'cover', style: 'DEFAULT' },
    // Read by the plugin during `cap sync`: the SDKs of the disabled providers are left out of the app.
    SocialLogin: {
      providers: { google: true, facebook: false, apple: false, twitter: false },
      logLevel: 1,
    },
  },
};

export default config;
