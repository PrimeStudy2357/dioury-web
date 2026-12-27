import { Link } from '@tanstack/react-router';
import { useEffect, useState, type PropsWithChildren } from 'react';
import { DiaryNote } from './DiaryNote';
import { DIARY_NOTES } from './content';

export const CATCHPHRASE = [
  'Diary와 Our의 합성어',
  '함께 쓰는 일기',
  '다이어리',
  '차차 생각해볼 예정',
];

/** 메모장 카드가 겹쳐지는 위치와 기울기 (DIARY_NOTES 순서대로) */
const NOTE_POSITIONS = [
  'left-0 top-0 -rotate-[2.5deg]',
  'left-[190px] top-[178px] rotate-2',
];

const BookIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22.5z" />
    <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2.5z" />
  </svg>
);

const useCatchphrase = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const counter = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 3000);

    return () => {
      clearInterval(counter);
    };
  }, []);

  return CATCHPHRASE[index % CATCHPHRASE.length];
};

/**
 * 인트로 화면 공통 레이아웃.
 * 왼쪽: 소개 문구 + 메모장 카드 / 오른쪽: 흰 카드 안에 children
 */
export const IntroTemplate = ({ children }: PropsWithChildren) => {
  const catchphrase = useCatchphrase();

  return (
    <div className="flex min-h-full w-full justify-center bg-paper p-6 font-sans-kr text-ink lg:h-full lg:items-center lg:p-12">
      {/* 큰 화면에서 내용이 퍼지지 않도록 최대 크기를 두고 가운데 정렬 */}
      <div className="flex w-full max-w-[1200px] flex-col gap-8 lg:h-full lg:max-h-[860px] lg:flex-row lg:gap-12">
        <section className="flex flex-col gap-12 lg:min-h-0 lg:flex-1 lg:justify-between lg:overflow-hidden lg:py-6 lg:pr-6 lg:pl-8">
          <h1 className="m-0 font-serif-kr text-4xl leading-[1.4] font-bold tracking-[-0.01em] lg:text-[44px]">
            Dioury는
            <br />
            <span
              key={catchphrase}
              className="inline-block animate-catchphrase-in border-b-[3px] border-brand-soft text-brand motion-reduce:animate-none"
            >
              {catchphrase}
            </span>
            <br />
            입니다.
          </h1>
          <div
            className="relative hidden h-[380px] md:block"
            role="img"
            aria-label="함께 쓴 일기 예시"
          >
            {DIARY_NOTES.map((note, i) => (
              <DiaryNote
                key={note.author}
                {...note}
                className={NOTE_POSITIONS[i % NOTE_POSITIONS.length]}
              />
            ))}
          </div>
        </section>

        {/* 데스크톱: 카드 높이는 화면에 고정, 내용이 넘치면 카드 안에서만 스크롤 */}
        <section className="flex w-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgba(60,45,20,0.06)] lg:min-h-0 lg:w-[440px] lg:shrink-0">
          <Link
            to="/"
            className="mx-8 mt-10 flex items-center gap-2.5 self-start text-brand lg:mx-12 lg:mt-14"
            aria-label="Dioury 처음 화면으로"
          >
            <BookIcon />
            <span className="font-serif-kr text-2xl font-bold text-ink">
              Dioury
            </span>
          </Link>
          <div className="intro-scroll flex flex-1 flex-col px-8 pt-10 pb-10 lg:min-h-0 lg:overflow-y-auto lg:px-12 lg:pb-14">
            {children}
          </div>
        </section>
      </div>
    </div>
  );
};
