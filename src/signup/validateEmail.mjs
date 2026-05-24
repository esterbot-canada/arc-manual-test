export function validateEmail(email) {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trimmed) && trimmed.length <= 254;
}
