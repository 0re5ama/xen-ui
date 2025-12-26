import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter(),
		package: {
			exports: (filepath) => filepath.endsWith('.svelte') || filepath.endsWith('.ts')
		}
	}
};

export default config;
