/**
 * 메인 페이지(/)에 노출되는 문구 모음.
 * 디자인 변경 없이 문구만 바꿀 때는 이 파일만 수정하면 된다.
 */

export type DiaryNoteTone = 'mint' | 'peach';

export interface DiaryNoteContent {
  /** 메모 오른쪽 위 이름표 */
  author: string;
  /** 메모 본문. 줄바꿈은 \n 으로 넣는다. */
  body: string;
  /** 이름표 색상 */
  tone: DiaryNoteTone;
}

/** 왼쪽에 겹쳐 보이는 메모장 카드 (위에서부터 순서대로) */
export const DIARY_NOTES: DiaryNoteContent[] = [
  {
    author: '[이름 A]',
    body: '오늘 처음으로 같이 일기를 써 봤다.\n생각보다 훨씬 재밌네!',
    tone: 'mint',
  },
  {
    author: '[이름 B]',
    body: '나도! 내일은 내가 먼저 쓸게.\n사진도 같이 올리자 :)',
    tone: 'peach',
  },
];

/** 오른쪽 카드에서 로그인 버튼 위에 보이는 문구 */
export const WELCOME_TITLE = '오늘의 페이지를\n함께 채워요';
export const WELCOME_DESCRIPTION =
  '친구, 가족, 연인과 한 권의 일기장을 나눠 써 보세요.';
