import { Link } from '@tanstack/react-router';
import { WELCOME_DESCRIPTION, WELCOME_TITLE } from './content';
import { IntroHeading, primaryButtonClass, secondaryButtonClass } from './ui';

export const Intro = () => {
  return (
    <div className="flex flex-1 flex-col gap-12">
      <div className="flex flex-1 flex-col justify-center">
        <IntroHeading title={WELCOME_TITLE} description={WELCOME_DESCRIPTION} />
      </div>
      <div className="flex flex-col gap-3">
        <Link to="/login" className={primaryButtonClass}>
          로그인
        </Link>
        <Link to="/signup" className={secondaryButtonClass}>
          회원가입
        </Link>
      </div>
    </div>
  );
};
