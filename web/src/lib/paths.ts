import { resolve } from '$app/paths';

/**
 * The site's base path with no trailing slash, for building links and data URLs.
 * Call it while rendering or loading, not once at the top of a module, because
 * it is relative to the current page during prerendering.
 */
export function basePath(): string {
	return resolve('/').replace(/\/$/, '');
}
