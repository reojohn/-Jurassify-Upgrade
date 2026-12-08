import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// Separate from Laravel's Vite/Wayfinder configuration.
export default defineConfig({
    plugins: [react()],
    publicDir: false,
    resolve: { alias: [
        { find: /^@inertiajs\/react$/, replacement: fileURLToPath(new URL('./resources/js/vercel/navigation.tsx', import.meta.url)) },
        { find: '@', replacement: fileURLToPath(new URL('./resources/js', import.meta.url)) },
    ] },
    build: { outDir: 'dist-vercel', emptyOutDir: true },
});
