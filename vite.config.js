import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function preloadCoverImage() {
  return {
    name: 'preload-cover-image',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const coverAsset = Object.values(ctx.bundle).find(
          item =>
            item.type === 'asset' &&
            typeof item.fileName === 'string' &&
            /envelope-cover.*\.webp$/.test(item.fileName)
        );
        if (!coverAsset) return html;
        const href = `/${coverAsset.fileName.replace(/^\//, '')}`;
        const tag = `    <link rel="preload" as="image" type="image/webp" href="${href}" fetchpriority="high" />\n`;
        return html.replace('</head>', `${tag}  </head>`);
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), preloadCoverImage()],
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
