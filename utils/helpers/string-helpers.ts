/**
 * Generate random string
 * @param length - String length
 * @param chars - Character set to use
 */
export function randomString(
  length: number,
  chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
): string {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate random alphanumeric string
 * @param length - String length
 */
export function randomAlphanumeric(length: number): string {
  return randomString(length, 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789');
}

/**
 * Generate random alphabetic string
 * @param length - String length
 */
export function randomAlphabetic(length: number): string {
  return randomString(length, 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz');
}

/**
 * Generate random numeric string
 * @param length - String length
 */
export function randomNumeric(length: number): string {
  return randomString(length, '0123456789');
}

/**
 * Capitalize first letter
 * @param str - Input string
 */
export function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Capitalize all words
 * @param str - Input string
 */
export function capitalizeWords(str: string): string {
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Convert to camelCase
 * @param str - Input string
 */
export function toCamelCase(str: string): string {
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
      return index === 0 ? word.toLowerCase() : word.toUpperCase();
    })
    .replace(/\s+/g, '');
}

/**
 * Convert to snake_case
 * @param str - Input string
 */
export function toSnakeCase(str: string): string {
  return str
    .replace(/([A-Z])/g, '_$1')
    .toLowerCase()
    .replace(/^_/, '');
}

/**
 * Convert to kebab-case
 * @param str - Input string
 */
export function toKebabCase(str: string): string {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/\s+/g, '-')
    .toLowerCase();
}

/**
 * Truncate string
 * @param str - Input string
 * @param maxLength - Maximum length
 * @param suffix - Suffix to add when truncated
 */
export function truncate(str: string, maxLength: number, suffix = '...'): string {
  if (str.length <= maxLength) return str;
  return str.substring(0, maxLength - suffix.length) + suffix;
}

/**
 * Remove whitespace from string
 * @param str - Input string
 */
export function removeWhitespace(str: string): string {
  return str.replace(/\s+/g, '');
}

/**
 * Normalize whitespace (replace multiple spaces with single space)
 * @param str - Input string
 */
export function normalizeWhitespace(str: string): string {
  return str.replace(/\s+/g, ' ').trim();
}

/**
 * Check if string is empty or whitespace
 * @param str - Input string
 */
export function isBlank(str: string): boolean {
  return !str || str.trim().length === 0;
}

/**
 * Generate slug from string
 * @param str - Input string
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Extract numbers from string
 * @param str - Input string
 */
export function extractNumbers(str: string): string {
  return str.replace(/\D/g, '');
}

/**
 * Extract letters from string
 * @param str - Input string
 */
export function extractLetters(str: string): string {
  return str.replace(/[^a-zA-Z]/g, '');
}

/**
 * Reverse string
 * @param str - Input string
 */
export function reverse(str: string): string {
  return str.split('').reverse().join('');
}

/**
 * Count occurrences of substring
 * @param str - Input string
 * @param substring - Substring to count
 */
export function countOccurrences(str: string, substring: string): number {
  return (str.match(new RegExp(substring, 'g')) || []).length;
}

/**
 * Mask string (useful for sensitive data)
 * @param str - Input string
 * @param visibleChars - Number of visible characters at start and end
 * @param maskChar - Character to use for masking
 */
export function mask(str: string, visibleChars = 4, maskChar = '*'): string {
  if (str.length <= visibleChars * 2) return maskChar.repeat(str.length);
  const start = str.substring(0, visibleChars);
  const end = str.substring(str.length - visibleChars);
  const masked = maskChar.repeat(str.length - visibleChars * 2);
  return `${start}${masked}${end}`;
}

/**
 * Generate unique string with timestamp
 * @param prefix - Prefix for the string
 */
export function uniqueString(prefix = ''): string {
  const timestamp = Date.now();
  const random = randomAlphanumeric(6);
  return prefix ? `${prefix}_${timestamp}_${random}` : `${timestamp}_${random}`;
}

/**
 * Check if string contains only digits
 * @param str - Input string
 */
export function isNumeric(str: string): boolean {
  return /^\d+$/.test(str);
}

/**
 * Check if string is valid email
 * @param str - Input string
 */
export function isValidEmail(str: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(str);
}

/**
 * Check if string is valid URL
 * @param str - Input string
 */
export function isValidUrl(str: string): boolean {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

/**
 * Pad string to specific length
 * @param str - Input string
 * @param length - Desired length
 * @param padChar - Character to pad with
 * @param padLeft - Pad on left side (true) or right side (false)
 */
export function pad(str: string, length: number, padChar = ' ', padLeft = true): string {
  if (str.length >= length) return str;
  const padding = padChar.repeat(length - str.length);
  return padLeft ? padding + str : str + padding;
}
