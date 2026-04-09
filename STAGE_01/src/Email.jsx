export function Email() {
  const email = 'mail@gmail.com'
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const check = emailRegex.test(email);

  return check ? email : null;
}
