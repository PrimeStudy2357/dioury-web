import clsx from 'clsx';
import type { ReactNode } from 'react';
import type { DiaryNoteContent, DiaryNoteTone } from './content';

const TONE_CLASS: Record<DiaryNoteTone, string> = {
  mint: 'bg-[#e3f1ec] text-[#24574c]',
  peach: 'bg-[#fbe7d6] text-[#7a3e12]',
};

const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="shrink-0"
  >
    {children}
  </svg>
);

const PinIcon = () => (
  <Icon>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Icon>
);

const PeopleIcon = () => (
  <Icon>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8" />
  </Icon>
);

const CommentIcon = () => (
  <Icon>
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
  </Icon>
);

interface DiaryNoteProps extends DiaryNoteContent {
  className?: string;
}

/** 인트로 왼쪽의 메모장 카드. 한 장이 세션(모임 기록) 하나를 보여준다. */
export const DiaryNote = ({
  date,
  timeline,
  tone,
  title,
  location,
  participants,
  reactions,
  comments,
  className,
}: DiaryNoteProps) => {
  return (
    <div
      className={clsx(
        'ruled-paper absolute w-[420px] max-w-full rounded-md bg-paper-note px-[26px] pt-[22px] pb-[26px] shadow-[0_10px_30px_rgba(60,45,20,0.13)]',
        className,
      )}
    >
      <div className="flex h-9 items-center justify-between gap-4 text-[13px] text-ink-muted">
        <span>{date}</span>
        <span
          className={clsx(
            'truncate rounded-full px-2.5 py-[3px] font-bold',
            TONE_CLASS[tone],
          )}
        >
          {timeline}
        </span>
      </div>
      <p className="m-0 truncate font-hand-kr text-2xl leading-9 text-[#3a332a]">
        {title}
      </p>
      <div className="flex h-9 items-center justify-between gap-4 text-[13px] text-ink-soft">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex min-w-0 items-center gap-1">
            <PinIcon />
            <span className="truncate">{location}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1">
            <PeopleIcon />
            {participants}명
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          {reactions.map((r) => (
            <span key={r.emoji}>
              {r.emoji} {r.count}
            </span>
          ))}
          <span className="flex items-center gap-1">
            <CommentIcon />
            {comments}
          </span>
        </div>
      </div>
    </div>
  );
};
