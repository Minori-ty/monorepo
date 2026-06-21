<script setup lang="ts">
/**
 * Modal component — imports Button via relative path.
 * Intra-package imports use relative paths for cross-package type compatibility;
 * Vite's tsconfigPaths resolves them at build time just like @ aliases.
 */
import { watch } from 'vue'
import { Teleport } from 'vue'
import Button from './Button.vue'
import type { ModalProps } from './Modal.types'

const props = withDefaults(defineProps<ModalProps>(), {
  visible: false,
  title: '',
  closable: true,
  width: '520px',
})

const emit = defineEmits<{
  close: []
}>()

/** Close on Escape key */
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.closable && props.visible) {
    emit('close')
  }
}

watch(
  () => props.visible,
  (v) => {
    if (v) {
      document.addEventListener('keydown', onKeydown)
      document.body.style.overflow = 'hidden'
    } else {
      document.removeEventListener('keydown', onKeydown)
      document.body.style.overflow = ''
    }
  },
)
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="visible" class="modal-overlay" @click.self="closable && emit('close')">
        <div class="modal-container" :style="{ maxWidth: width }">
          <!-- Header -->
          <header class="modal-header">
            <h3 class="modal-title">{{ title }}</h3>
            <Button
              v-if="closable"
              variant="outline"
              size="sm"
              aria-label="Close modal"
              @click="emit('close')"
            >
              ✕
            </Button>
          </header>

          <!-- Body -->
          <div class="modal-body">
            <slot />
          </div>

          <!-- Footer -->
          <footer v-if="$slots.footer" class="modal-footer">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal-container {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  width: 90vw;
  display: flex;
  flex-direction: column;
  max-height: 85vh;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px 0;
}

.modal-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #111827;
}

.modal-body {
  padding: 24px;
  overflow-y: auto;
  color: #374151;
  line-height: 1.6;
}

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 24px 20px;
}

/* Transition */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform 0.25s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-container {
  transform: scale(0.95);
}

.modal-leave-to .modal-container {
  transform: scale(0.95);
}
</style>
