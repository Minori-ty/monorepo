/** Props for the Modal component */
export interface ModalProps {
  /** Whether the modal is visible */
  visible?: boolean
  /** Modal title */
  title?: string
  /** Whether the modal can be closed by clicking outside or pressing Escape */
  closable?: boolean
  /** Width of the modal */
  width?: string
}
