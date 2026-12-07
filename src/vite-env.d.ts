/// <reference types="vite/client" />

interface ImportMetaEnv {
  // Intentionally empty — site analytics use Vercel Web Analytics only (see docs/privacy-analytics.md).
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}