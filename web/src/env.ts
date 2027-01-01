import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN: {
		public: true,
		description: 'Cloudflare Web Analytics token. Leave empty to turn analytics off.',
		// Optional: local builds and checks run without it.
		schema: (value) => value ?? ''
	}
});
