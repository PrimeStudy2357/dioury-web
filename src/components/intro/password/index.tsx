import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import {
  Field,
  IntroHeading,
  inputClass,
  primaryButtonClass,
  textLinkClass,
} from '../ui';

export const FindPW = () => {
  const [email, setEmail] = useState('');

  return (
    <div className="flex flex-1 flex-col justify-center gap-8">
      <IntroHeading
        title="비밀번호 찾기"
        description="가입할 때 사용한 이메일 주소를 입력해 주세요."
      />
      <Field label="이메일" htmlFor="find-pw-email">
        <input
          id="find-pw-email"
          type="email"
          autoComplete="email"
          className={inputClass}
          placeholder="email@example.com"
          onChange={(event) => {
            setEmail(event.target.value);
          }}
        />
      </Field>
      <button
        className={primaryButtonClass}
        onClick={() => {
          alert(`${email} 주소로 메일을 보냈습니다.`);
        }}
      >
        메일 보내기
      </button>
      <div className="flex justify-center">
        <Link to="/login" className={textLinkClass}>
          뒤로가기
        </Link>
      </div>
    </div>
  );
};
