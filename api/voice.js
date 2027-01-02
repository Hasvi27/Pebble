// Keeps voice recordings and photos for pebbles. They arrive already locked: the key travels only inside the link
// (after the #), which browsers never send to a server. So nobody here can hear or see them.
import { put, get } from '@vercel/blob';

const DAYS = 90, MAX = 2_000_000, ID = /^[a-z0-9]{20}$/;
const no = (status, error) => Response.json({ error }, { status });

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (!origin || new URL(origin).host !== request.headers.get('host')) return no(403, 'Wrong site');
  if (Number(request.headers.get('content-length')) > MAX) return no(413, 'Too long');
  const body = await request.arrayBuffer();
  if (body.byteLength < 64 || body.byteLength > MAX) return no(413, 'Too long');
  const id = Array.from(crypto.getRandomValues(new Uint8Array(20)), x => (x % 36).toString(36)).join('');
  try {
    await put(`voice/${id}`, Buffer.from(body), { access: 'private', contentType: 'application/octet-stream', ttlDays: DAYS });
    return Response.json({ id });
  } catch (e) {
    console.error(e);
    return no(503, 'Could not save');
  }
}

export async function GET(request) {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!ID.test(id)) return no(400, 'Bad id');
  try {
    const r = await get(`voice/${id}`, { access: 'private' });
    if (!r || !r.stream) return no(404, 'Gone');
    return new Response(r.stream, { headers: { 'content-type': 'application/octet-stream', 'cache-control': 'private, max-age=86400', 'x-content-type-options': 'nosniff' } });
  } catch (e) {
    console.error(e);
    return no(404, 'Gone');
  }
}
