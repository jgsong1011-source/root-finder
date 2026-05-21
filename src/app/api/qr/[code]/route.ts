import QRCode from 'qrcode';
import { getSessionState } from '@/lib/session';

export async function GET(request: Request, ctx: RouteContext<'/api/qr/[code]'>) {
  const { code } = await ctx.params;
  const result = await getSessionState(code);

  if (result.state === 'NOT_FOUND') {
    return Response.json({ error: 'Session not found' }, { status: 404 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? `https://${request.headers.get('host') ?? 'localhost:3000'}`;
  const url = `${baseUrl}/s/${code}`;

  const pngBuffer = await QRCode.toBuffer(url, {
    type: 'png',
    width: 1024,
    margin: 2,
    color: { dark: '#201E21', light: '#FFFFFF' },
  });

  const download = new URL(request.url).searchParams.get('download');
  const headers: Record<string, string> = {
    'Content-Type': 'image/png',
    'Cache-Control': 'public, max-age=86400',
  };
  if (download) {
    headers['Content-Disposition'] = `attachment; filename="rootfinder-${code}.png"`;
  }

  return new Response(new Uint8Array(pngBuffer), { headers });
}
