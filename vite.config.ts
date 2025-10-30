import { defineConfig, loadEnv } from 'vite';
import svgr from 'vite-plugin-svgr';

import react from '@vitejs/plugin-react';

const cherryPickedKeys = [''];

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    const processEnv = Object.fromEntries(
        Object.entries(env).filter(([key]) => cherryPickedKeys.includes(key)),
    );

    Object.assign(process.env, processEnv);

    return {
        define: {
            'process.env': processEnv,
        },
        plugins: [react(), svgr()],
        resolve: {
            alias: {
                '@': '/src',
            },
        },
    };
});
