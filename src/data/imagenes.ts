import type { ImageMetadata } from 'astro';

/**
 * Width ladder for the photos' srcset. Steps are close enough that a
 * browser at any viewport and pixel density (1x, 2x, 3x) finds a file just
 * above what it needs, and the list stops at the source's own width so
 * nothing is upscaled.
 */
const PASOS = [320, 400, 480, 560, 640, 720, 800, 960, 1120, 1280, 1440, 1600, 1920];

export function anchos(foto: ImageMetadata): number[] {
	return [...PASOS.filter((w) => w < foto.width), foto.width];
}

/** AVIF first, WebP next; the <img> inside <picture> falls back to JPEG. */
export const FORMATOS = ['avif', 'webp'] as const;
