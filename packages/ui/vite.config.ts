import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { resolve } from 'path'

export default defineConfig({
    plugins: [
        vue(),
        // Resolves @ path aliases defined in tsconfig.json
        // Generate .d.ts declarations
        dts({
            insertTypesEntry: true,
            cleanVueFileName: true, // Remove .vue extension from declaration file names
        }),
    ],

    build: {
        lib: {
            entry: resolve(__dirname, 'src/index.ts'),
            name: 'NhentaiUI',
            formats: ['es'],
            fileName: () => 'index.mjs',
        },
        rollupOptions: {
            // Externalize vue so consumers provide their own
            external: ['vue'],
            output: {
                globals: {
                    vue: 'Vue',
                },
            },
        },
        sourcemap: false,
    },
    resolve: {
        tsconfigPaths: true, // 原生开启 tsconfig.json paths 解析
    },
})
