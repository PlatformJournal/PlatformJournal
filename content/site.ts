// Set NEXT_PUBLIC_SITE_URL to the real address before building, e.g. https://example.com
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').replace(/\/+$/, '');
export const SITE_NAME = 'PlatformJournal';
export const SITE_TITLE = 'PlatformJournal — Computer Science, Explained Deeply';
export const SITE_DESCRIPTION = 'Deep, research-grade explainers on computer science and technology: AI, programming, the web, security, data and systems — written for curious readers everywhere.';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path}`;
export const DEFAULT_IMAGE = absoluteUrl('/og-default.png');
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, '');

// All images are our own files in public/ (starts with "/"). No hotlinked images.
export const imageUrl = (image: string) => absoluteUrl(image);
export const photo = (image: string, ..._rest: unknown[]) => { void _rest; return `${BASE_PATH}${image}`; };
export const photoSet = (..._rest: unknown[]) => { void _rest; return undefined; };
