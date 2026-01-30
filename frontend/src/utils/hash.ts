/**
 * MVP: Simple non-cryptographic hash for local password storage only.
 * Production must use backend auth (e.g. bcrypt) – never rely on client-side hashing for security.
 */
export function simpleHash(str: string): string {
  let h = 0;
  const s = str + "smarttrack_salt";
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h = (h << 5) - h + c;
    h |= 0;
  }
  return Math.abs(h).toString(36);
}
