import { computeToken, setAdminCookie } from '@/lib/auth';

export async function POST(request: Request) {
  const { password } = await request.json();

  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const token = await computeToken(password);
  await setAdminCookie(token);
  return Response.json({ ok: true });
}
