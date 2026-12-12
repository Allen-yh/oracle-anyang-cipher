/// <reference types="vite/client" />

declare const __APP_VERSION__: string;

interface ImportMetaEnv {
  readonly VITE_GITHUB_REPO?: string;
  readonly VITE_UPDATE_URL?: string;
  readonly VITE_DOMESTIC_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
