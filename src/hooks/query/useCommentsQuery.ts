import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { requestGetComments } from '../../api/session';

/** page를 생략하면 세션의 모든 댓글 페이지를 가리킨다 (일괄 무효화용) */
export const commentsQueryKey = (sessionId: number, page?: number) =>
  page === undefined ? ['comments', sessionId] : ['comments', sessionId, page];

export const useCommentsQuery = (sessionId: number, page: number) => {
  return useQuery({
    queryKey: commentsQueryKey(sessionId, page),
    queryFn: () => requestGetComments(sessionId, page),
    // 페이지를 넘기는 동안 이전 페이지를 유지해 목록이 깜빡이지 않도록
    placeholderData: keepPreviousData,
  });
};
