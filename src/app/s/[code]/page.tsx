import { getSessionState } from '@/lib/session';
import { CARDS } from '@/lib/cards';
import SessionClient from './SessionClient';

export default async function SessionPage(props: PageProps<'/s/[code]'>) {
  const { code } = await props.params;
  const result = await getSessionState(code);

  if (result.state === 'NOT_FOUND') {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-gray-50 px-6 text-center">
        <p className="text-2xl font-bold text-gray-800">유효하지 않은 링크입니다</p>
        <p className="mt-2 text-gray-500">진행자에게 올바른 QR 코드를 요청하세요.</p>
      </div>
    );
  }

  if (result.state === 'PENDING') {
    const start = new Date(result.session!.startAt).toLocaleString('ko-KR', {
      timeZone: 'Asia/Seoul',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-gray-50 px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">ROOT FINDER</p>
        <p className="mt-4 text-xl font-bold text-gray-800">{result.session!.name}</p>
        <p className="mt-6 text-2xl font-bold text-gray-700">세션이 곧 시작됩니다</p>
        <p className="mt-2 text-gray-500">시작 예정: {start}</p>
      </div>
    );
  }

  if (result.state === 'EXPIRED') {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-gray-50 px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">ROOT FINDER</p>
        <p className="mt-4 text-xl font-bold text-gray-800">{result.session!.name}</p>
        <p className="mt-6 text-2xl font-bold text-gray-700">세션이 종료되었습니다</p>
        <p className="mt-2 text-gray-500">진행자에게 문의해 주세요.</p>
      </div>
    );
  }

  return (
    <SessionClient
      sessionCode={code}
      sessionName={result.session!.name}
      cards={CARDS}
    />
  );
}
