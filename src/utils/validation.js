export const EMAIL_RE = /^\S+@\S+\.\S+$/;
export const PHONE_RE = /^[\d\s+()-]{8,}$/;

export function validateEmail(value) {
  const v = (value || '').trim();
  if (!v) return 'This field is required.';
  if (!EMAIL_RE.test(v)) return 'Enter a valid email address.';
  return '';
}

export function validatePhone(value) {
  const v = (value || '').trim();
  if (!v) return 'This field is required.';
  if (!PHONE_RE.test(v)) return 'Enter a valid phone number.';
  return '';
}

export function validateRequired(value) {
  return (value || '').trim() ? '' : 'This field is required.';
}

export function validatePassword(value) {
  const v = (value || '').trim();
  if (!v) return 'This field is required.';
  if (v.length < 6) return 'Use at least 6 characters.';
  return '';
}
