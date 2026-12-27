import { Link } from '@tanstack/react-router';
import IcoShow from '@/assets/icon/icoShow.svg?react';
import IcoHide from '@/assets/icon/icoHide.svg?react';
import { useState } from 'react';
import { requestSignIn } from '../../../api/signin';
import { isAxiosError } from 'axios';
import clsx from 'clsx';
import {
  Field,
  IntroHeading,
  inputClass,
  primaryButtonClass,
  textLinkClass,
} from '../ui';

export const Login = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleClickLogin = async () => {
    if (isLoading) {
      return;
    }

    if (!email) {
      alert('이메일을 입력해주세요.');
      return;
    }
    if (!password) {
      alert('비밀번호를 입력해주세요.');
      return;
    }

    // 로그인 API 호출
    setIsLoading(true);
    try {
      await requestSignIn({ email, password });
      window.location.href = '/';
    } catch (error) {
      if (isAxiosError(error) && error.response?.data?.message) {
        alert(error.response?.data?.message);
      } else {
        alert('로그인에 실패하였습니다.');
        console.error('로그인 중 원인을 알 수 없는 오류가 발생하였습니다. :: ');
        console.error(error);
      }
    }

    setIsLoading(false);
  };

  return (
    <div className="flex flex-1 flex-col justify-center gap-8">
      <IntroHeading title="로그인" />
      <div className="flex flex-col gap-4">
        <Field label="이메일" htmlFor="login-email">
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            className={inputClass}
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleClickLogin();
              }
            }}
          />
        </Field>
        <Field label="비밀번호" htmlFor="login-password">
          <div className="relative">
            <input
              id="login-password"
              type={isPasswordVisible ? 'text' : 'password'}
              autoComplete="current-password"
              className={clsx(inputClass, 'pr-12')}
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleClickLogin();
                }
              }}
            />
            <button
              type="button"
              aria-label={
                isPasswordVisible ? '비밀번호 숨기기' : '비밀번호 보기'
              }
              className="absolute inset-y-0 right-1 flex w-11 items-center justify-center text-ink-muted hover:text-ink"
              onClick={() => {
                setIsPasswordVisible((prev) => !prev);
              }}
            >
              {isPasswordVisible ? (
                <IcoHide className="w-6 h-6 gray" />
              ) : (
                <IcoShow className="w-6 h-6 gray" />
              )}
            </button>
          </div>
        </Field>
      </div>
      <button onClick={handleClickLogin} className={primaryButtonClass}>
        로그인
      </button>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <Link to="/signup" className={textLinkClass}>
          계정이 없으신가요?
        </Link>
        <Link to="/login/password" className={textLinkClass}>
          비밀번호를 잊었습니까?
        </Link>
        <Link to="/" className={textLinkClass}>
          뒤로가기
        </Link>
      </div>
    </div>
  );
};
