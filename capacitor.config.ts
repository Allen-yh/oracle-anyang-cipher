import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.anyang.oracle',
  appName: 'ORACLE 殷契',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#0B0B0D',
    allowMixedContent: true,
  },
};

export default config;
