import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        // Resolves @ path aliases defined in tsconfig.json
    ],
    resolve: {
        tsconfigPaths: true, // 原生开启 tsconfig.json paths 解析
    },
})
