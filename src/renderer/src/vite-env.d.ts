/// <reference types="vite/client" />
import type { MaigunApi } from '../../preload/index'

interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_API_TOKEN?: string
  readonly VITE_WS_URL?: string
}

declare global {
  interface Window {
    maigun: MaigunApi
  }
}

export {}
