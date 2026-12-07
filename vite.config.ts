import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const PRELOADED_FONT_PATTERNS = [
  /manrope-cyrillic-wght-normal.*\.woff2$/i,
  /manrope-latin-wght-normal.*\.woff2$/i,
  /plus-jakarta-sans-latin-wght-normal.*\.woff2$/i,
];

function productionCspPlugin(): Plugin {
  return {
    name: 'inject-production-csp-and-font-preloads',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      const bootMatch = html.match(
        /<script\s+id=["']theme-boot["'][^>]*>([\s\S]*?)<\/script>/i
      );
      const scriptSources = ["'self'"];
      if (bootMatch?.[1]) {
        const hash = createHash('sha256')
          .update(bootMatch[1], 'utf8')
          .digest('base64');
        scriptSources.push(`'sha256-${hash}'`);
      }

      const csp = [
        "default-src 'self'",
        `script-src ${scriptSources.join(' ')}`,
        "style-src 'self' 'unsafe-inline'",
        "font-src 'self'",
        "img-src 'self' data:",
        "media-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join('; ');

      const tags: HtmlTagDescriptor[] = [
        {
          tag: 'meta',
          attrs: {
            'http-equiv': 'Content-Security-Policy',
            content: csp,
          },
          injectTo: 'head-prepend',
        },
      ];

      if (ctx.bundle) {
        const isNested = (ctx.filename ?? '')
          .replace(/\\/g, '/')
          .endsWith('/en/index.html');
        const assetPrefix = isNested ? '../' : './';
        const matchedFonts = Object.keys(ctx.bundle).filter((fileName) =>
          PRELOADED_FONT_PATTERNS.some((pattern) => pattern.test(fileName))
        );
        for (const fileName of matchedFonts) {
          tags.push({
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'font',
              type: 'font/woff2',
              href: `${assetPrefix}${fileName}`,
              crossorigin: '',
            },
            injectTo: 'head',
          });
        }
      }

      return { html, tags };
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), productionCspPlugin()],
  server: {
    port: 3000,
    host: '127.0.0.1',
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        en: resolve(__dirname, 'en/index.html'),
      },
    },
    assetsInlineLimit: (filePath) => {
      if (/\.(woff2?|ttf|otf|eot)$/i.test(filePath)) {
        return false;
      }
      return undefined;
    },
  },
});
