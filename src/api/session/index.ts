import APIInstance from '..';
import type {
  CommentPageType,
  CommentType,
  CommentVoteType,
  CreateSessionType,
  GetSessionListParams,
  ReactionType,
  SessionPaginationType,
  SessionType,
} from '../../types/session.type';

type CreateSessionRawResponse = {
  success: boolean;
  data: SessionType;
};

type GetSessionRawResponse = {
  success: boolean;
  data: SessionType;
};

type ReactionListRawResponse = {
  success: boolean;
  data: ReactionType[];
};

type CommentListRawResponse = {
  success: boolean;
  data: CommentType[];
  pagination: SessionPaginationType;
  commentCnt: number;
};

const toCommentPage = ({
  data,
  pagination,
  commentCnt,
}: CommentListRawResponse): CommentPageType => ({
  comments: data,
  pagination,
  commentCnt,
});

type GetSessionListRawResponse = {
  success: boolean;
  data: SessionType[];
  pagination: SessionPaginationType;
};

export const requestCreateSession = async (params: CreateSessionType) => {
  return await APIInstance.post<CreateSessionRawResponse>(`/session`, {
    ...params,
  });
};

export const requestGetSessionList = async (params: GetSessionListParams) => {
  const { data } = await APIInstance.get<GetSessionListRawResponse>(
    `/session`,
    { params },
  );

  return {
    sessions: data.data,
    pagination: data.pagination,
  };
};

export const requestGetSession = async (id: number) => {
  const { data } = await APIInstance.get<GetSessionRawResponse>(
    `/session/${id}`,
  );

  return data.data;
};

export const requestGetReactions = async (sessionId: number) => {
  const { data } = await APIInstance.get<ReactionListRawResponse>(
    `/session/${sessionId}/reaction`,
  );

  return data.data;
};

/** 이미 남긴 이모지면 취소, 아니면 추가. 갱신된 반응 목록을 반환 */
export const requestToggleReaction = async (
  sessionId: number,
  emoji: string,
) => {
  const { data } = await APIInstance.post<ReactionListRawResponse>(
    `/session/${sessionId}/reaction`,
    { emoji },
  );

  return data.data;
};

/** page가 마지막 페이지를 넘으면 서버가 마지막 페이지를 내려준다 */
export const requestGetComments = async (sessionId: number, page: number) => {
  const { data } = await APIInstance.get<CommentListRawResponse>(
    `/session/${sessionId}/comment`,
    { params: { page } },
  );

  return toCommentPage(data);
};

/**
 * 갱신된 댓글 페이지를 반환.
 * - 최상위 댓글: 새 댓글이 있는 페이지 (page 무시)
 * - parentId를 넘기면 해당 댓글의 답글로 작성하고 page를 반환
 */
export const requestCreateComment = async (
  sessionId: number,
  content: string,
  page: number,
  parentId?: number,
) => {
  const { data } = await APIInstance.post<CommentListRawResponse>(
    `/session/${sessionId}/comment`,
    { content, parentId },
    { params: { page } },
  );

  return toCommentPage(data);
};

/** 갱신된 댓글 페이지를 반환 (삭제로 페이지가 줄면 마지막 페이지) */
export const requestDeleteComment = async (
  sessionId: number,
  commentId: number,
  page: number,
) => {
  const { data } = await APIInstance.delete<CommentListRawResponse>(
    `/session/${sessionId}/comment/${commentId}`,
    { params: { page } },
  );

  return toCommentPage(data);
};

/** 같은 유형이면 취소, 다른 유형이면 변경, 없으면 추가. 갱신된 댓글 페이지를 반환 */
export const requestVoteComment = async (
  sessionId: number,
  commentId: number,
  type: CommentVoteType,
  page: number,
) => {
  const { data } = await APIInstance.post<CommentListRawResponse>(
    `/session/${sessionId}/comment/${commentId}/vote`,
    { type },
    { params: { page } },
  );

  return toCommentPage(data);
};
