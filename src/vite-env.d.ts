/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Endereço do app de pedidos (ex.: https://kbap-crm.vercel.app). */
  readonly VITE_PEDIDOS_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
