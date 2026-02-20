/**
 * Utility functions for the templating engine
 * Author: Omaine Lewis
 * Company: Lewis Advirtising & Marketing
 * 
 * This module provides foundational helper functions used by the Compiler
 * and Renderer: HTML escaping (for XSS prevention), nested object property
 * access, and path validation.
 *
 */

/**
 * Escapes HTML special characters to prevent XSS attacks.
 * Converts &, <, >, ", and ' to their corresponding HTML entities.
 *
 * @param {*} str - Value to escape (converted to string; null/undefined → '').
 * @returns {string} Escaped string safe to insert into HTML.
 */

export function escapeHtml(str) {
  if (str == null) return '';
  
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Safely retrieve a nested property from an object using dot notation.
 * Returns undefined if any step in the path is null, undefined, or not an object.
 * Used by the Compiler for safe context variable access.
 *
 * @param {*} obj - Object to retrieve property from.
 * @param {string} path - Dot-separated path (e.g., 'user.profile.name').
 * @returns {*} Property value or undefined if path doesn't exist or is invalid.
 */
export function deepGet(obj, path) {
  if (!obj || typeof obj !== 'object') return undefined;
  if (!path) return obj;
  
  const keys = path.split('.');
  let result = obj;
  
  for (const key of keys) {
    if (result == null || typeof result !== 'object') return undefined;
    result = result[key];
  }
  
  return result;
}

/**
 * Validate whether a string is a valid JavaScript property path.
 * Checks that the path follows the pattern: identifier(.identifier)*
 * Valid examples: 'x', 'user', 'user.name', 'user.profile.email'
 * Invalid examples: '123', 'user-name', 'user.123', 'user.'
 *
 * @param {string} path - Path string to validate.
 * @returns {boolean} True if path is a valid dot-notation identifier path.
 */
export function isValidPath(path) {
  return /^[a-zA-Z_$][a-zA-Z0-9_$]*(\.[a-zA-Z_$][a-zA-Z0-9_$]*)*$/.test(path);
}