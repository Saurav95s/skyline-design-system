/// <reference types="vite/client" />

declare global {
  interface Window {
    Skyline?: {
      toast: (msg: string) => void
      openSheet: (sel: string) => void
      hydrate?: (root?: ParentNode | Document) => void
      setTheme?: (theme: string) => void
    }
  }
}

export {}
