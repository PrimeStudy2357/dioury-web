import clsx from 'clsx';
import type { DiaryNoteContent, DiaryNoteTone } from './content';

const TONE_CLASS: Record<DiaryNoteTone, string> = {
  mint: 'bg-[#e3f1ec] text-[#24574c]',
  peach: 'bg-[#fbe7d6] text-[#7a3e12]',
};

const todayLabel = () =>
  new Intl.DateTimeFormat('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }).format(new Date());

interface DiaryNoteProps extends DiaryNoteContent {
  className?: string;
}

export const DiaryNote = ({
  author,
  body,
  tone,
  className,
}: DiaryNoteProps) => {
  return (
    <div
      className={clsx(
        'ruled-paper absolute w-[420px] max-w-full rounded-md bg-paper-note px-[26px] pt-[22px] pb-[26px] shadow-[0_10px_30px_rgba(60,45,20,0.13)]',
        className,
      )}
    >
      <div className="flex h-9 items-center justify-between text-[13px] text-ink-muted">
        <span>{todayLabel()}</span>
        <span
          className={clsx(
            'rounded-full px-2.5 py-[3px] font-bold',
            TONE_CLASS[tone],
          )}
        >
          {author}
        </span>
      </div>
      <p className="m-0 whitespace-pre-line font-hand-kr text-2xl leading-9 text-[#3a332a]">
        {body}
      </p>
    </div>
  );
};
