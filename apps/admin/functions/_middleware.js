// Basic-auth gate for the admin dashboard preview. Password comes from
// the ADMIN_PASSWORD environment variable set on the Pages project.
export async function onRequest(context) {
  const expected = context.env.ADMIN_PASSWORD;
  if (!expected) return new Response('Admin access not configured.', { status: 503 });
  const header = context.request.headers.get('Authorization') || '';
  const [scheme, encoded] = header.split(' ');
  if (scheme === 'Basic' && encoded) {
    const decoded = atob(encoded);
    const password = decoded.slice(decoded.indexOf(':') + 1);
    if (password === expected) return context.next();
  }
  return new Response('Authentication required.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Casablanca Admin", charset="UTF-8"' },
  });
}
