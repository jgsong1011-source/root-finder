'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

function toKSTIso(localDatetimeValue: string): string {
  // datetime-local gives "2026-06-01T14:00" — append KST offset
  return `${localDatetimeValue}:00+09:00`;
}

export default function NewSessionPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [startAt, setStartAt] = useState('');
  const [endAt, setEndAt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          startAt: toKSTIso(startAt),
          endAt: toKSTIso(endAt),
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? '오류가 발생했습니다.');
        return;
      }
      const session = await res.json();
      router.push(`/admin/session/${session.code}`);
    } catch {
      setError('오류가 발생했습니다. 다시 시도하세요.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-lg">
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-1 text-sm text-gray-500"
        >
          ← 뒤로
        </button>
        <h1 className="text-2xl font-black text-gray-900">새 세션 만들기</h1>
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">
              세션 이름
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="예) 현대엔지니어링 팀장 워크숍 2회차"
              required
              className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">
              시작 일시 (KST)
            </label>
            <input
              type="datetime-local"
              value={startAt}
              onChange={(e) => setStartAt(e.target.value)}
              required
              className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">
              종료 일시 (KST)
            </label>
            <input
              type="datetime-local"
              value={endAt}
              onChange={(e) => setEndAt(e.target.value)}
              required
              className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-2xl bg-gray-900 py-4 text-base font-bold text-white disabled:opacity-50 active:opacity-80"
          >
            {loading ? '생성 중...' : '만들기'}
          </button>
        </form>
      </div>
    </div>
  );
}
