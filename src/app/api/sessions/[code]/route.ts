import { getSessionState } from '@/lib/session';

export async function GET(_req: Request, ctx: RouteContext<'/api/sessions/[code]'>) {
  const { code } = await ctx.params;
  const result = await getSessionState(code);
  return Response.json(result);
}
