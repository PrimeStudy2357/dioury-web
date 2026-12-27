import clsx from 'clsx';
import type { PropsWithChildren, ReactNode } from 'react';

/** 인트로(메인/로그인/회원가입/비밀번호 찾기) 화면에서 함께 쓰는 스타일 */

export const inputClass =
  'h-12 w-full min-w-0 rounded-xl border border-paper-border bg-white px-4 text-base text-ink outline-none transition-colors placeholder:text-[#a39a8c] focus:border-brand focus:ring-2 focus:ring-brand-soft/60 disabled:bg-paper disabled:text-ink-muted motion-reduce:transition-none';

export const primaryButtonClass =
  'flex h-14 w-full items-center justify-center rounded-[14px] bg-brand text-[17px] font-bold text-white transition-colors hover:bg-brand-hover motion-reduce:transition-none';

export const secondaryButtonClass =
  'flex h-14 w-full items-center justify-center rounded-[14px] border-[1.5px] border-paper-border bg-white text-[17px] font-bold text-ink transition-colors hover:bg-[#f6f2ea] motion-reduce:transition-none';

/** 입력칸 옆에 붙는 작은 버튼 (인증확인, 중복확인 등) */
export const inlineButtonClass =
  'flex h-12 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-brand bg-white px-4 text-[15px] font-bold text-brand transition-colors hover:bg-[#eef5f2] motion-reduce:transition-none';

export const textLinkClass =
  'text-sm text-ink-soft underline-offset-4 transition-colors hover:text-brand hover:underline motion-reduce:transition-none';

export const errorTextClass = 'text-[#c0362c]';

interface IntroHeadingProps {
  title: string;
  description?: string;
}

/** 카드 안의 제목 + 설명. 제목 줄바꿈은 \n 으로 넣는다. */
export const IntroHeading = ({ title, description }: IntroHeadingProps) => (
  <div className="flex flex-col gap-3">
    <h2 className="m-0 break-keep whitespace-pre-line font-serif-kr text-[34px] leading-[1.35] font-bold">
      {title}
    </h2>
    {description && (
      <p className="m-0 break-keep text-base leading-relaxed text-ink-soft">
        {description}
      </p>
    )}
  </div>
);

interface FieldProps {
  label: string;
  htmlFor?: string;
  /** 입력칸 아래 안내/오류 문구 */
  message?: ReactNode;
  isError?: boolean;
}

/** 라벨 + 입력 영역 + 안내 문구 한 묶음 */
export const Field = ({
  label,
  htmlFor,
  message,
  isError,
  children,
}: PropsWithChildren<FieldProps>) => (
  <div className="flex flex-col gap-2">
    <label htmlFor={htmlFor} className="text-sm font-bold text-ink">
      {label}
    </label>
    {children}
    {Boolean(message) && (
      <p
        aria-live="polite"
        className={clsx(
          'm-0 text-[13px] leading-5',
          isError ? errorTextClass : 'text-ink-soft',
        )}
      >
        {message}
      </p>
    )}
  </div>
);
