export function validateCredentials(email: string, password: string) {
  const allowedEmail = process.env.AUTH_EMAIL;
  const allowedPassword = process.env.AUTH_PASSWORD;

  if (!allowedEmail || !allowedPassword) {
    // In case env vars are not set, allow anything for local dev.
    return { valid: true };
  }

  const valid = email === allowedEmail && password === allowedPassword;
  return { valid };
}