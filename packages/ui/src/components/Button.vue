<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps } from './Button.types'

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  type: 'button',
})

const emit = defineEmits<{
  click: [e: MouseEvent]
}>()

const sizeClass = computed(() => `btn--${props.size}`)
const variantClass = computed(() => `btn--${props.variant}`)
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="['btn', sizeClass, variantClass]"
    @click="emit('click', $event)"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  line-height: 1;
  user-select: none;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Sizes */
.btn--sm {
  padding: 6px 12px;
  font-size: 13px;
  gap: 4px;
}

.btn--md {
  padding: 10px 20px;
  font-size: 15px;
  gap: 6px;
}

.btn--lg {
  padding: 14px 28px;
  font-size: 17px;
  gap: 8px;
}

/* Variants */
.btn--primary {
  background: #3b82f6;
  color: #fff;
  border-color: #3b82f6;
}

.btn--primary:hover:not(:disabled) {
  background: #2563eb;
  border-color: #2563eb;
}

.btn--secondary {
  background: #6b7280;
  color: #fff;
  border-color: #6b7280;
}

.btn--secondary:hover:not(:disabled) {
  background: #4b5563;
  border-color: #4b5563;
}

.btn--outline {
  background: transparent;
  color: #3b82f6;
  border-color: #3b82f6;
}

.btn--outline:hover:not(:disabled) {
  background: #eff6ff;
}
</style>
