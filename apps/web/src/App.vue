<script setup lang="ts">
import { ref } from 'vue'
import { Button, Modal } from '@nhentai/ui'
import { capitalize, clamp, chunk } from '@nhentai/utils'

/** A simple list derived from chunking a names array */
const allNames = ['alice', 'bob', 'charlie', 'diana', 'eve', 'frank']
const grouped = chunk(allNames, 2)
const displayedNames = grouped.map((g) => g.map((n) => capitalize(n)).join(' & '))

const count = ref(5)
const modalVisible = ref(false)

function increment() {
    count.value = clamp(count.value + 1, 0, 10)
}

function decrement() {
    count.value = clamp(count.value - 1, 0, 10)
}
</script>

<template>
    <main class="app">
        <h1>@nhentai/monorepo</h1>
        <p class="subtitle">turbo · vite-tsconfig-paths · @ alias · rolldown</p>

        <!-- Counter demo (uses clamp from @nhentai/utils) -->
        <section class="section">
            <h2>Counter <span class="badge">@nhentai/utils</span></h2>
            <p class="hint">Value clamped between 0–10 via <code>clamp()</code></p>
            <div class="counter-row">
                <Button variant="outline" size="sm" @click="decrement">−</Button>
                <span class="count">{{ count }}</span>
                <Button variant="outline" size="sm" @click="increment">+</Button>
            </div>
        </section>

        <!-- Names demo (uses chunk + capitalize from @nhentai/utils) -->
        <section class="section">
            <h2>Name Groups <span class="badge">@nhentai/utils</span></h2>
            <p class="hint"><code>chunk(allNames, 2)</code> + <code>capitalize()</code></p>
            <ul class="name-list">
                <li v-for="name in displayedNames" :key="name">{{ name }}</li>
            </ul>
        </section>

        <!-- Buttons demo (from @nhentai/ui) -->
        <section class="section">
            <h2>Button Variants <span class="badge">@nhentai/ui</span></h2>
            <div class="btn-grid">
                <Button variant="primary" size="lg" @click="() => {}">Primary LG</Button>
                <Button variant="secondary" size="md" @click="() => {}">Secondary MD</Button>
                <Button variant="outline" size="sm" @click="() => {}">Outline SM</Button>
                <Button variant="primary" disabled @click="() => {}">Disabled</Button>
            </div>
        </section>

        <!-- Modal demo (from @nhentai/ui) -->
        <section class="section">
            <h2>Modal <span class="badge">@nhentai/ui</span></h2>
            <Button variant="primary" @click="modalVisible = true">Open Modal</Button>

            <Modal :visible="modalVisible" title="Example Modal" @close="modalVisible = false">
                <p>This modal is rendered via <code>&lt;Teleport to=&quot;body&quot;&gt;</code>.</p>
                <p>It internally uses <strong>Button</strong> imported via <code>@/components/Button.vue</code>.</p>

                <template #footer>
                    <Button variant="outline" size="sm" @click="modalVisible = false">Cancel</Button>
                    <Button variant="primary" size="sm" @click="modalVisible = false">Confirm</Button>
                </template>
            </Modal>
        </section>
    </main>
</template>

<style scoped>
.app {
    max-width: 720px;
    margin: 0 auto;
    padding: 48px 24px;
    font-family:
        'Inter',
        system-ui,
        -apple-system,
        sans-serif;
}

h1 {
    font-size: 32px;
    font-weight: 800;
    margin: 0 0 4px;
}

.subtitle {
    color: #6b7280;
    margin: 0 0 40px;
}

.section {
    margin-bottom: 36px;
    padding: 24px;
    background: #f9fafb;
    border-radius: 12px;
    border: 1px solid #e5e7eb;
}

.section h2 {
    margin: 0 0 8px;
    font-size: 18px;
}

.badge {
    display: inline-block;
    font-size: 11px;
    font-weight: 600;
    background: #dbeafe;
    color: #1e40af;
    padding: 2px 8px;
    border-radius: 4px;
    vertical-align: middle;
}

.hint {
    color: #6b7280;
    font-size: 14px;
    margin: 0 0 16px;
}

.hint code {
    background: #e5e7eb;
    padding: 1px 5px;
    border-radius: 3px;
    font-size: 13px;
}

.counter-row {
    display: flex;
    align-items: center;
    gap: 16px;
}

.count {
    font-size: 28px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    min-width: 40px;
    text-align: center;
}

.name-list {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.name-list li {
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    padding: 6px 14px;
    font-size: 14px;
}

.btn-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
}
</style>
