import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
	// Base path detection:
	//   • dev or custom-domain (CNAME present in static/): base = ''
	//   • gh-pages subpath fallback: base = '/fakethirtyeight.com'
	const dev = process.env.NODE_ENV !== 'production';
	const hasCname = existsSync(resolve(process.cwd(), 'static/CNAME'));
	const base: '' | `/${string}` = dev || hasCname ? '' : '/fakethirtyeight.com';

	return {
		plugins: [
			sveltekit({
				preprocess: vitePreprocess(),
				adapter: adapter({
					pages: 'build',
					assets: 'build',
					fallback: '404.html',
					precompress: false,
					strict: true
				}),
				alias: { $lib: 'src/lib' },
				paths: { base },
				prerender: {
					handleHttpError: 'warn',
					handleMissingId: 'warn',
					handleUnseenRoutes: 'warn'
				}
			})
		],
		server: {
			proxy: {
				'/thumb': {
					target: 'https://archive.org/services/img',
					changeOrigin: true,
					rewrite: (path: string) => path.replace(/^\/thumb/, '')
				}
			}
		}
	};
});
