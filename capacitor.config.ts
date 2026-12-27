import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sistematierra.app',
  appName: 'Sistema Tierra',
  webDir: 'dist',
  backgroundColor: '#080e1c',
  android: {
    backgroundColor: '#080e1c',
    allowMixedContent: false
  }
};

export default config;
