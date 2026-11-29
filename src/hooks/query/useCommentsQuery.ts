import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { requestGetComments } from '../../api/session';
import type { CommentListParams } from '../../types/session.type';

/** params를 생략하면 세션의 모든 댓글 페이지를 가리킨다 (일괄 무효화용) */
export const commentsQueryKey = (
  sessionId: number,
  params?: CommentListParams,
) =>
  params === undefined
    ? ['comments', sessionId]
    : ['comments', sessionId, params.sortBy, params.page];

export const useCommentsQuery = (
  sessionId: number,
  params: CommentListParams,
) => {
  return useQuery({
    queryKey: commentsQueryKey(sessionId, params),
    queryFn: () => requestGetComments(sessionId, params),
    // 페이지·정렬을 바꾸는 동안 이전 목록을 유지해 깜빡이지 않도록
    placeholderData: keepPreviousData,
  });
};
