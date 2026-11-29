import {
  LIST_ORDER,
  type CommentSortBy,
  type SessionListSortBy,
} from '../constants/order';

type ListOrder = (typeof LIST_ORDER)[keyof typeof LIST_ORDER];

export type SessionType = {
  id: number;
  timelineId: number;
  title: string;
  place: string;
  date: string;
  content: string;
  isPublic: boolean;
  writerNickname: string;
  writerId: number;
  viewCnt: number;
  reactionCnt: number;
  commentCnt: number;
  participantCnt: number;
  createdAt: string;
};

export type CreateSessionType = Pick<
  SessionType,
  'timelineId' | 'title' | 'place' | 'date' | 'content' | 'isPublic'
> & {
  participantIds?: number[];
};

/** 페이지네이션 정보 (세션 목록·댓글 목록 공통) */
export type SessionPaginationType = {
  page: number;
  perPage: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
};

export type GetSessionListParams = {
  timelineId: number;
  page?: number;
  perPage?: number;
  sortBy?: SessionListSortBy;
  order?: ListOrder;
};

export type ReactionType = {
  emoji: string;
  count: number;
  /** 요청자가 이 이모지로 반응했는지 */
  reacted: boolean;
  /** 반응한 사용자 (먼저 반응한 순) */
  users: { id: number; nickname: string }[];
};

export type CommentVoteType = 'UP' | 'DOWN';

/** 댓글·답글 공통 추천/비추천 정보 */
type CommentVoteSummary = {
  upCnt: number;
  downCnt: number;
  /** 요청자의 투표 (없으면 null) */
  myVote: CommentVoteType | null;
};

export type ReplyType = {
  id: number;
  content: string;
  createdAt: string;
  user: { id: number; nickname: string };
  /** 요청자가 작성한 댓글인지 */
  isMine: boolean;
} & CommentVoteSummary;

/** 최상위 댓글. 답글이 남은 채 삭제되면 내용·작성자 없이 자리만 남는다 */
export type CommentType = {
  id: number;
  createdAt: string;
  /** 작성 순 */
  replies: ReplyType[];
} & CommentVoteSummary &
  (
    | {
        isDeleted: false;
        content: string;
        user: { id: number; nickname: string };
        isMine: boolean;
      }
    | { isDeleted: true; content: null; user: null; isMine: false }
  );

/** 댓글 목록 한 페이지. 페이지는 최상위 댓글 기준이며 답글은 부모와 같은 페이지에 모두 포함 */
export type CommentPageType = {
  comments: CommentType[];
  pagination: SessionPaginationType;
  /** 세션 전체 댓글 수 (삭제되지 않은 댓글 + 답글) */
  commentCnt: number;
};

/** 댓글 목록 요청 파라미터 (조회·작성·삭제·투표 공통) */
export type CommentListParams = {
  /** 마지막 페이지를 넘으면 서버가 마지막 페이지를 내려준다 */
  page: number;
  sortBy: CommentSortBy;
};
