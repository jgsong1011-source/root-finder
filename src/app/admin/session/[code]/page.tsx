import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getSessionState } from '@/lib/session';
import CopyButton from './CopyButton';

export default async function SessionDetailPage(props: PageProps<'/admin/session/[code]'>) {
  const { code } = await props.params;
  const result = await getSessionState(code);

  if (result.state === 'NOT_FOUND' || !result.session) {
    notFound();
  }

  const session = result.session;
  const stateLabel =
    result.state === 'ACTIVE' ? '진행 중' : result.state === 'PENDING' ? '시작 전' : '종료됨';
  const stateColor =
    result.state === 'ACTIVE'
      ? 'bg-green-100 text-green-700'
      : result.state === 'PENDING'
      ? 'bg-yellow-100 text-yellow-700'
      : 'bg-gray-100 text-gray-500';

  const participantUrl = `${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/s/${code}`;
  const qrUrl = `/api/qr/${code}`;

  return (
    <div className="min-h-dvh bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-lg">
        <Link href="/admin" className="mb-6 flex items-center gap-1 text-sm text-gray-500">
          ← 대시보드
        </Link>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">ROOT FINDER</p>
              <h1 className="mt-1 text-xl font-black text-gray-900">{session.name}</h1>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${stateColor}`}>
              {stateLabel}
            </span>
          </div>

          <div className="mt-4 space-y-1 text-sm text-gray-600">
            <p>
              <span className="font-semibold">시작:</span>{' '}
              {new Date(session.startAt).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}
            </p>
            <p>
              <span className="font-semibold">종료:</span>{' '}
              {new Date(session.endAt).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}
            </p>
            <p>
              <span className="font-semibold">코드:</span>{' '}
              <span className="font-mono text-gray-900">{code}</span>
            </p>
          </div>

          <div className="mt-6">
            <p className="mb-1 text-sm font-semibold text-gray-700">참가자 링크</p>
            <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2">
              <span className="flex-1 truncate font-mono text-xs text-gray-600">{participantUrl}</span>
              <CopyButton text={participantUrl} />
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-4">
            <p className="self-start text-sm font-semibold text-gray-700">QR 코드</p>
            <Image
              src={qrUrl}
              alt={`QR code for session ${code}`}
              width={240}
              height={240}
              className="rounded-2xl"
            />
            <a
              href={`${qrUrl}?download=1`}
              download={`rootfinder-${code}.png`}
              className="w-full rounded-2xl border-2 border-gray-900 py-3 text-center text-sm font-bold text-gray-900 active:opacity-70"
            >
              QR 이미지 다운로드
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
