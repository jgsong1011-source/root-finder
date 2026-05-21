import Link from 'next/link';
import { listSessions } from '@/lib/session';

export default async function AdminPage() {
  const sessions = await listSessions();

  return (
    <div className="min-h-dvh bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">ROOT FINDER</p>
            <h1 className="mt-1 text-2xl font-black text-gray-900">진행자 대시보드</h1>
          </div>
          <Link
            href="/admin/new"
            className="rounded-2xl bg-gray-900 px-5 py-3 text-sm font-bold text-white active:opacity-80"
          >
            새 세션
          </Link>
        </div>

        <div className="mt-8 space-y-3">
          {sessions.length === 0 && (
            <p className="text-center text-gray-400 py-12">세션이 없습니다. 새 세션을 만들어 보세요.</p>
          )}
          {sessions.map((session) => {
            const now = new Date();
            const start = new Date(session.startAt);
            const end = new Date(session.endAt);
            const state =
              now < start ? 'PENDING' : now > end ? 'EXPIRED' : 'ACTIVE';
            const stateLabel =
              state === 'ACTIVE' ? '진행 중' : state === 'PENDING' ? '시작 전' : '종료됨';
            const stateColor =
              state === 'ACTIVE'
                ? 'bg-green-100 text-green-700'
                : state === 'PENDING'
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-gray-100 text-gray-500';

            return (
              <Link
                key={session.code}
                href={`/admin/session/${session.code}`}
                className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm active:opacity-70"
              >
                <div className="flex flex-col gap-1">
                  <p className="font-bold text-gray-900">{session.name}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(session.startAt).toLocaleString('ko-KR', {
                      timeZone: 'Asia/Seoul',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                    {' – '}
                    {new Date(session.endAt).toLocaleString('ko-KR', {
                      timeZone: 'Asia/Seoul',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${stateColor}`}>
                  {stateLabel}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
