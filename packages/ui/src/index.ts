/**
 * @nhentai/ui — Vue 3 component library
 *
 * Components are re-exported via .ts wrappers so that generated .d.ts
 * declarations are self-contained (no references to .vue files).
 * Intra-package imports within .vue SFCs use relative paths for
 * cross-package TypeScript compatibility.
 */

export { default as Button } from './components/Button.vue'
export type { ButtonProps } from './components/Button.types'
export { default as Modal } from './components/Modal.vue'
export type { ModalProps } from './components/Modal.types'
