/**
 * 메인 페이지(/)에 노출되는 문구 모음.
 * 디자인 변경 없이 문구만 바꿀 때는 이 파일만 수정하면 된다.
 */

export type DiaryNoteTone = 'mint' | 'peach';

export interface DiaryNoteContent {
  /** 메모 왼쪽 위 날짜 (세션 날짜) */
  date: string;
  /** 메모 오른쪽 위 이름표 (타임라인 이름) */
  timeline: string;
  /** 이름표 색상 */
  tone: DiaryNoteTone;
  /** 세션 제목 (손글씨로 표시) */
  title: string;
  /** 모임 장소 */
  location: string;
  /** 참여 인원 수 */
  participants: number;
  /** 달린 이모지 반응 */
  reactions: { emoji: string; count: number }[];
  /** 댓글 수 */
  comments: number;
}

/** 왼쪽에 겹쳐 보이는 메모장 카드 (위에서부터 순서대로) */
export const DIARY_NOTES: DiaryNoteContent[] = [
  {
    date: '3월 14일 토요일',
    timeline: '주말 풋살 모임',
    tone: 'mint',
    title: '3월 정기전',
    location: '망원 유수지 풋살장',
    participants: 8,
    reactions: [
      { emoji: '👍', count: 5 },
      { emoji: '😂', count: 3 },
    ],
    comments: 7,
  },
  {
    date: '3월 11일 수요일',
    timeline: '퇴근 후 보드게임',
    tone: 'peach',
    title: '강남역 번개모임',
    location: '강남역 보드게임 카페',
    participants: 4,
    reactions: [{ emoji: '😂', count: 4 }],
    comments: 3,
  },
];

/** 오른쪽 카드에서 로그인 버튼 위에 보이는 문구 */
export const WELCOME_TITLE = '오늘의 페이지를\n함께 채워요';
export const WELCOME_DESCRIPTION =
  '친구, 동료, 연인과 한 권의 일기장을 나눠 써 보세요.';
