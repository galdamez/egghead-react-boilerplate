import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
    root: 'src',
    plugins: [react()],
    server: {
        port: 9000
    },
    build: {
        outDir: '../dist',
        emptyOutDir: true
    },
    test: {
        environment: 'jsdom',
        clearMocks: true
    }
})
