// Replace this email to change who can access /admin
export const ADMIN_EMAIL = 'vishakhaghira17@gmail.com';

export function isAdminUser(user) {
  return Boolean(
    user?.email && user.email.trim().toLowerCase() === ADMIN_EMAIL.trim().toLowerCase()
  );
}
