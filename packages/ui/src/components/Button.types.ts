/** Props for the Button component */
export interface ButtonProps {
  /** Button visual variant */
  variant?: 'primary' | 'secondary' | 'outline'
  /** Button size */
  size?: 'sm' | 'md' | 'lg'
  /** Disable the button */
  disabled?: boolean
  /** Button type attribute */
  type?: 'button' | 'submit' | 'reset'
}
