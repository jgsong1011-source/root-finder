'use client';

import { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import type { Card } from '@/types';
import { CATEGORY_META, getCategoryMeta } from '@/lib/cards';

type Props = {
  sessionCode: string;
  sessionName: string;
  cards: Card[];
};

type Screen = 'intro' | 'cards' | 'results';

const STORAGE_KEY = (code: string) => `rootfinder:progress:${code}`;

export default function SessionClient({ sessionCode, sessionName, cards }: Props) {
  const [screen, setScreen] = useState<Screen>('intro');
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'swipe' | 'grid'>('swipe');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY(sessionCode));
      if (raw) {
        const data = JSON.parse(raw);
        setChecked(new Set(data.checkedCardIds ?? []));
      }
    } catch {
      // ignore parse errors
    }
  }, [sessionCode]);

  const save = useCallback(
    (next: Set<string>) => {
      try {
        localStorage.setItem(
          STORAGE_KEY(sessionCode),
          JSON.stringify({
            sessionCode,
            checkedCardIds: Array.from(next),
            lastUpdatedAt: new Date().toISOString(),
          })
        );
      } catch {
        // ignore storage errors
      }
    },
    [sessionCode]
  );

  const toggle = useCallback(
    (id: string) => {
      setChecked((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        save(next);
        return next;
      });
    },
    [save]
  );

  const reset = useCallback(() => {
    const empty = new Set<string>();
    setChecked(empty);
    save(empty);
    setScreen('cards');
  }, [save]);

  if (screen === 'intro') {
    return <IntroScreen sessionName={sessionName} onStart={() => setScreen('cards')} />;
  }

  if (screen === 'results') {
    return (
      <ResultsScreen
        cards={cards}
        checked={checked}
        onEdit={() => setScreen('cards')}
        onReset={reset}
        toggle={toggle}
      />
    );
  }

  return (
    <CardScreen
      cards={cards}
      checked={checked}
      toggle={toggle}
      viewMode={viewMode}
      setViewMode={setViewMode}
      onResults={() => setScreen('results')}
    />
  );
}

function IntroScreen({ sessionName, onStart }: { sessionName: string; onStart: () => void }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-between bg-[#201E21] px-6 py-12 text-white pb-[env(safe-area-inset-bottom,24px)]">
      <div className="flex flex-col items-center gap-2 pt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">ROOT FINDER</p>
        <p className="mt-1 text-center text-sm text-white/60">{sessionName}</p>
      </div>
      <div className="flex flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-black leading-tight">
          우리 조직의 문제,<br />그 뿌리를 찾아봅니다
        </h1>
        <p className="max-w-xs text-base text-white/70 leading-relaxed">
          우리 조직에 해당한다고 느끼는 카드를 모두 체크해 주세요. 정답은 없습니다.
        </p>
      </div>
      <button
        onClick={onStart}
        className="w-full max-w-xs rounded-2xl bg-white py-4 text-lg font-bold text-[#201E21] active:opacity-80"
      >
        시작하기
      </button>
    </div>
  );
}

function CardScreen({
  cards,
  checked,
  toggle,
  viewMode,
  setViewMode,
  onResults,
}: {
  cards: Card[];
  checked: Set<string>;
  toggle: (id: string) => void;
  viewMode: 'swipe' | 'grid';
  setViewMode: (v: 'swipe' | 'grid') => void;
  onResults: () => void;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
        <span className="text-sm font-semibold text-gray-700">
          {checked.size} / {cards.length} 체크됨
        </span>
        <div className="flex gap-1 rounded-lg border border-gray-200 p-0.5">
          <button
            onClick={() => setViewMode('swipe')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              viewMode === 'swipe'
                ? 'bg-gray-900 text-white'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            스와이프
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              viewMode === 'grid'
                ? 'bg-gray-900 text-white'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            그리드
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">
        {viewMode === 'swipe' ? (
          <SwipeView cards={cards} checked={checked} toggle={toggle} />
        ) : (
          <GridView cards={cards} checked={checked} toggle={toggle} />
        )}
      </div>

      <div className="sticky bottom-0 border-t border-gray-200 bg-white px-4 py-3 pb-[env(safe-area-inset-bottom,12px)]">
        <button
          onClick={onResults}
          className="w-full rounded-2xl bg-gray-900 py-4 text-base font-bold text-white active:opacity-80"
        >
          결과 보기
        </button>
      </div>
    </div>
  );
}

function SwipeView({
  cards,
  checked,
  toggle,
}: {
  cards: Card[];
  checked: Set<string>;
  toggle: (id: string) => void;
}) {
  const [emblaRef] = useEmblaCarousel({ loop: false, align: 'center' });

  return (
    <div ref={emblaRef} className="h-full overflow-hidden">
      <div className="flex h-full gap-4 px-6 py-6">
        {cards.map((card) => {
          const meta = getCategoryMeta(card.category)!;
          const isChecked = checked.has(card.id);
          return (
            <div
              key={card.id}
              className="relative flex-none w-[calc(100vw-48px)]"
              style={{ minWidth: 'calc(100vw - 48px)' }}
            >
              <button
                onClick={() => toggle(card.id)}
                className="relative flex h-full w-full min-h-[60vh] flex-col justify-between rounded-3xl p-6 text-left transition-transform active:scale-[0.98]"
                style={{ backgroundColor: meta.hex }}
              >
                <div className="flex items-start justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/60">
                    ROOT FINDER
                  </span>
                  {isChecked && (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-white stroke-2">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                </div>
                <p className="text-2xl font-black leading-snug text-white">
                  {card.text}
                </p>
                <div className="flex items-end justify-between">
                  <span className="text-xs text-white/50">탭하여 체크</span>
                  <span className="rounded-lg bg-white/20 px-3 py-1 text-sm font-bold text-white">
                    {card.category}
                  </span>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GridView({
  cards,
  checked,
  toggle,
}: {
  cards: Card[];
  checked: Set<string>;
  toggle: (id: string) => void;
}) {
  return (
    <div className="h-full overflow-y-auto px-4 py-4">
      <div className="grid grid-cols-2 gap-3">
        {cards.map((card) => {
          const meta = getCategoryMeta(card.category)!;
          const isChecked = checked.has(card.id);
          return (
            <button
              key={card.id}
              onClick={() => toggle(card.id)}
              className="relative flex min-h-[160px] flex-col justify-between rounded-2xl p-4 text-left transition-transform active:scale-95"
              style={{
                backgroundColor: meta.hex,
                outline: isChecked ? '3px solid white' : 'none',
                outlineOffset: '-3px',
              }}
            >
              {isChecked && (
                <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-white/30">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white stroke-2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              )}
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                ROOT FINDER
              </span>
              <p className="mt-2 text-sm font-black leading-snug text-white">
                {card.text}
              </p>
              <span className="mt-2 self-end rounded-md bg-white/20 px-2 py-0.5 text-xs font-bold text-white">
                {card.category}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ResultsScreen({
  cards,
  checked,
  onEdit,
  onReset,
  toggle,
}: {
  cards: Card[];
  checked: Set<string>;
  onEdit: () => void;
  onReset: () => void;
  toggle: (id: string) => void;
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const checkedCards = cards.filter((c) => checked.has(c.id));
  const categoriesWithCards = CATEGORY_META.filter((meta) =>
    checkedCards.some((c) => c.category === meta.key)
  );

  return (
    <div className="flex min-h-dvh flex-col bg-gray-50">
      <header className="sticky top-0 z-10 bg-white px-4 py-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">ROOT FINDER</p>
        <h1 className="mt-1 text-xl font-black text-gray-900">내가 찾은 우리 조직의 뿌리</h1>
        <p className="mt-1 text-sm text-gray-500">
          총 {checkedCards.length}장 · {categoriesWithCards.length}개 영역
        </p>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        {checkedCards.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-gray-400">체크한 카드가 없습니다.</p>
            <button
              onClick={onEdit}
              className="mt-4 text-sm font-semibold text-gray-700 underline"
            >
              카드 체크하러 가기
            </button>
          </div>
        )}
        {CATEGORY_META.map((meta) => {
          const group = checkedCards.filter((c) => c.category === meta.key);
          if (group.length === 0) return null;
          return (
            <section key={meta.key}>
              <div
                className="flex items-center gap-2 rounded-xl px-4 py-2"
                style={{ backgroundColor: meta.hex }}
              >
                <span className="text-sm font-black text-white">{meta.name}</span>
                <span className="ml-auto rounded-full bg-white/20 px-2 py-0.5 text-xs font-bold text-white">
                  {group.length}
                </span>
              </div>
              <div className="mt-2 space-y-2">
                {group.map((card) => (
                  <button
                    key={card.id}
                    onClick={() => toggle(card.id)}
                    className="flex w-full items-center gap-3 rounded-xl bg-white px-4 py-3 text-left shadow-sm active:opacity-70"
                  >
                    <span className="flex-1 text-sm font-semibold text-gray-800">{card.text}</span>
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-none stroke-gray-400 stroke-2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <div className="sticky bottom-0 flex gap-3 border-t border-gray-200 bg-white px-4 py-3 pb-[env(safe-area-inset-bottom,12px)]">
        <button
          onClick={onEdit}
          className="flex-1 rounded-2xl border-2 border-gray-900 py-3.5 text-sm font-bold text-gray-900 active:opacity-70"
        >
          수정하기
        </button>
        <button
          onClick={() => setConfirmReset(true)}
          className="flex-1 rounded-2xl bg-gray-100 py-3.5 text-sm font-bold text-gray-500 active:opacity-70"
        >
          처음부터
        </button>
      </div>

      {confirmReset && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 px-4 pb-[env(safe-area-inset-bottom,16px)]">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6">
            <p className="text-center text-base font-bold text-gray-900">모든 선택을 초기화할까요?</p>
            <p className="mt-1 text-center text-sm text-gray-500">이 작업은 되돌릴 수 없습니다.</p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmReset(false)}
                className="flex-1 rounded-2xl border-2 border-gray-200 py-3 text-sm font-bold text-gray-700"
              >
                취소
              </button>
              <button
                onClick={onReset}
                className="flex-1 rounded-2xl bg-red-500 py-3 text-sm font-bold text-white"
              >
                초기화
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
