const allowedOrigins = new Set(['https://mriziq.github.io', 'http://localhost:5173', 'http://127.0.0.1:5173']);
const tokenPattern = /^[a-f0-9]{32}$/;

async function tokenHash(token) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const headers = { 'Cache-Control': 'no-store', 'Content-Type': 'application/json', 'Vary': 'Origin', 'Referrer-Policy': 'no-referrer' };
    if (!allowedOrigins.has(origin)) return new Response(null, { status: 403, headers });
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });
    if (request.method !== 'POST' || !['/invitation', '/response'].includes(new URL(request.url).pathname)) return reply({ error: 'Not found.' }, 404);
    try {
      if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return reply({ error: 'Invalid request.' }, 400);
      const text = await request.text();
      if (text.length > 10000) return reply({ error: 'Request too large.' }, 413);
      const body = JSON.parse(text);
      if (typeof body.token !== 'string' || !tokenPattern.test(body.token)) return reply({ error: 'Invitation not found.' }, 404);
      const hash = await tokenHash(body.token);
      const household = await env.DB.prepare('SELECT guests, plus_one, response FROM households WHERE token_hash = ?').bind(hash).first();
      if (!household) return reply({ error: 'Invitation not found.' }, 404);
      const guests = JSON.parse(household.guests);
      if (new URL(request.url).pathname === '/invitation') {
        const response = household.response ? JSON.parse(household.response) : null;
        return reply({ guests, plusOne: Boolean(household.plus_one), response });
      }
      const { attendance, email, plusOneName } = body;
      if (!Array.isArray(attendance) || attendance.length !== guests.length || !attendance.every((v) => v === 'yes' || v === 'no') || typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || typeof plusOneName !== 'string' || plusOneName.trim().length > 100 || (!household.plus_one && plusOneName.trim())) return reply({ error: 'Please check your answers and email address.' }, 400);
      const response = { attendance, email: email.trim(), plusOneName: plusOneName.trim() };
      await env.DB.prepare('UPDATE households SET response = ?, updated_at = CURRENT_TIMESTAMP WHERE token_hash = ?').bind(JSON.stringify(response), hash).run();
      return reply({ saved: true });
    } catch (error) {
      console.error('RSVP request failed', error instanceof SyntaxError ? 'invalid JSON' : 'service error');
      return reply({ error: 'We could not process your request. Please try again.' }, 500);
    }
  },
};
