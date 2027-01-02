import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function preloadGateImages() {
  return {
    name: 'preload-gate-images',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;

        const targets = [
          { pattern: /haveli-arch-frame.*\.webp$/, priority: 'high' },
          { pattern: /haveli-door-left.*\.webp$/, priority: 'high' },
          { pattern: /haveli-door-right.*\.webp$/, priority: 'high' },
          { pattern: /haveli-courtyard.*\.webp$/, priority: 'low' }
        ];

        const tags = targets
          .map(({ pattern, priority }) => {
            const asset = Object.values(ctx.bundle).find(
              item =>
                item.type === 'asset' &&
                typeof item.fileName === 'string' &&
                pattern.test(item.fileName)
            );
            if (!asset) return '';
            const href = `/${asset.fileName.replace(/^\//, '')}`;
            return `    <link rel="preload" as="image" type="image/webp" href="${href}" fetchpriority="${priority}" />`;
          })
          .filter(Boolean)
          .join('\n');

        return tags ? html.replace('</head>', `${tags}\n  </head>`) : html;
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), preloadGateImages()],
  server: {
    port: 3000,
    host: true
  },
  preview: {
    port: 3000,
    host: true
  },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['framer-motion']
        }
      }
    }
  }
});
