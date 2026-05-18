import xss from 'xss';

/**
 * Allowed HTML tags for hero/content fields.
 * Preserves basic formatting while stripping dangerous tags.
 */
const ALLOWED_TAGS = ['br', 'span', 'strong', 'em', 'b', 'i', 'u', 'p', 'a'];

/**
 * Sanitizes HTML content by stripping dangerous tags and attributes.
 * Used for hero_heading_en/ar and hero_description_en/ar fields.
 *
 * @param html - Raw HTML string that may contain user input
 * @returns Sanitized HTML string with only safe tags preserved
 */
export function sanitizeHtml(html: string): string {
  return xss(html, {
    whiteList: {
      br: [],
      span: ['class', 'style'],
      strong: [],
      em: [],
      b: [],
      i: [],
      u: [],
      p: [],
      a: ['href', 'title', 'target'],
    },
    stripIgnoreTag: true,
    stripIgnoreTagBody: ['script', 'style', 'iframe', 'object', 'embed'],
  });
}

/**
 * Strips all HTML tags from a string — for plain-text fields only.
 * Used for contact form fields (name, phone, service, country, message).
 *
 * @param text - Raw string that may contain HTML
 * @returns Plain text with all HTML tags removed
 */
export function stripHtml(text: string): string {
  return xss(text, {
    whiteList: {},
    stripIgnoreTag: true,
    stripIgnoreTagBody: ['script', 'style', 'iframe', 'object', 'embed'],
  });
}
