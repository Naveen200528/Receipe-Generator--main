/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string;
  // Add other VITE_ environment variables here
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
