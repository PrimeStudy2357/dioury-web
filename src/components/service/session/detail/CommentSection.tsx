import { useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import ThumbDownOutlinedIcon from '@mui/icons-material/ThumbDownOutlined';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import { isAxiosError } from 'axios';
import clsx from 'clsx';
import {
  requestCreateComment,
  requestDeleteComment,
  requestVoteComment,
} from '../../../../api/session';
import {
  commentsQueryKey,
  useCommentsQuery,
} from '../../../../hooks/query/useCommentsQuery';
import { sessionQueryOptions } from '../../../../hooks/query/useSessionQuery';
import { useConfirm } from '../../../../hooks/useConfirm';
import { Dropdown } from '../../../common/Dropdown';
import { Pagination } from '../../../common/Pagination';
import {
  COMMENT_SORT_BY,
  COMMENT_SORT_BY_LABEL,
  type CommentSortBy,
} from '../../../../constants/order';
import type {
  CommentPageType,
  CommentVoteType,
  ReplyType,
} from '../../../../types/session.type';

const MAX_COMMENT_LENGTH = 1000;

const SORT_OPTIONS = Object.values(COMMENT_SORT_BY).map((value) => ({
  value,
  label: COMMENT_SORT_BY_LABEL[value],
}));

interface CommentSectionProps {
  sessionId: number;
}

export const CommentSection = ({ sessionId }: CommentSectionProps) => {
  const queryClient = useQueryClient();
  const confirm = useConfirm();
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<CommentSortBy>(
    COMMENT_SORT_BY.CREATED_AT,
  );
  const { data } = useCommentsQuery(sessionId, { page, sortBy });
  const comments = data?.comments ?? [];
  /** 요청한 페이지가 마지막 페이지를 넘으면 서버가 맞춰 준 실제 페이지 */
  const currentPage = data?.pagination.page ?? page;
  const totalPages = data?.pagination.totalPages ?? 1;
  /** 작성·삭제·투표 응답으로 받을 페이지 (보고 있는 페이지·정렬 그대로) */
  const listParams = { page: currentPage, sortBy };
  const [content, setContent] = useState('');
  /** 답글 입력창이 열린 댓글 (한 번에 하나만) */
  const [replyParentId, setReplyParentId] = useState<number | null>(null);
  const [replyContent, setReplyContent] = useState('');
  /** 답글 목록을 펼친 댓글 */
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());
  /** 댓글 작성 후 맨 아래로 스크롤할 차례인지 (새 댓글이 그려진 뒤에 스크롤해야 함) */
  const [shouldScrollToBottom, setShouldScrollToBottom] = useState(false);

  useEffect(() => {
    if (!shouldScrollToBottom) return;
    setShouldScrollToBottom(false);
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth',
    });
  }, [shouldScrollToBottom]);

  const handleUpdated = (updated: CommentPageType) => {
    // 작성·삭제로 다른 페이지 구성도 바뀌므로 캐시된 페이지는 다음 방문 때 다시 불러온다
    queryClient.invalidateQueries({
      queryKey: commentsQueryKey(sessionId),
      refetchType: 'none',
    });
    queryClient.setQueryData(
      commentsQueryKey(sessionId, { page: updated.pagination.page, sortBy }),
      updated,
    );
    // 새 댓글이 있는 페이지 등 서버가 내려준 페이지로 이동
    setPage(updated.pagination.page);
    // 상단 "댓글 N" 카운트도 함께 갱신
    queryClient.setQueryData(
      sessionQueryOptions(sessionId).queryKey,
      (session) => session && { ...session, commentCnt: updated.commentCnt },
    );
  };

  const handleError = (error: Error) => {
    alert(
      isAxiosError(error) && error.response?.data?.message
        ? error.response.data.message
        : '댓글을 처리하지 못했습니다.',
    );
  };

  const { mutate: create, isPending: isCreating } = useMutation({
    mutationFn: () => requestCreateComment(sessionId, content, listParams),
    onSuccess: (updated) => {
      handleUpdated(updated);
      setContent('');
      // 새 댓글은 목록 끝(입력창 바로 위)에 붙으므로 맨 아래로 내려서 보여준다
      setShouldScrollToBottom(true);
    },
    onError: handleError,
  });

  const { mutate: createReply, isPending: isCreatingReply } = useMutation({
    mutationFn: (parentId: number) =>
      requestCreateComment(sessionId, replyContent, listParams, parentId),
    onSuccess: (updated) => {
      handleUpdated(updated);
      setReplyContent('');
      setReplyParentId(null);
    },
    onError: handleError,
  });

  const { mutate: remove, isPending: isDeleting } = useMutation({
    mutationFn: (commentId: number) =>
      requestDeleteComment(sessionId, commentId, listParams),
    onSuccess: handleUpdated,
    onError: handleError,
  });

  const {
    mutate: vote,
    isPending: isVoting,
    variables: voteVariables,
  } = useMutation({
    mutationFn: ({
      commentId,
      type,
    }: {
      commentId: number;
      type: CommentVoteType;
    }) => requestVoteComment(sessionId, commentId, type, listParams),
    onSuccess: handleUpdated,
    onError: handleError,
  });
  /** 투표 요청 중인 댓글 (해당 댓글의 버튼만 잠근다) */
  const votingId = isVoting ? voteVariables?.commentId : undefined;
  const handleVote = (commentId: number, type: CommentVoteType) =>
    vote({ commentId, type });

  const handleSortChange = (newSortBy: CommentSortBy) => {
    setSortBy(newSortBy);
    // 정렬이 바뀌면 첫 페이지부터
    setPage(1);
  };

  const handleDelete = async (commentId: number) => {
    if (await confirm({ title: '댓글을 삭제하시겠습니까?' })) {
      remove(commentId);
    }
  };

  const toggleReplies = (commentId: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (!next.delete(commentId)) next.add(commentId);
      return next;
    });
  };

  /** 기존 답글을 보면서 작성할 수 있도록 답글 목록도 함께 펼친다 */
  const openReplyForm = (commentId: number) => {
    setReplyParentId(commentId);
    setReplyContent('');
    setExpandedIds((prev) => new Set(prev).add(commentId));
  };

  return (
    <section className="flex flex-col gap-4 px-6 pt-8">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">댓글 {data?.commentCnt ?? 0}</h3>
        <Dropdown
          value={sortBy}
          options={SORT_OPTIONS}
          onChange={handleSortChange}
          align="right"
        />
      </div>
      <ul className="flex flex-col">
        {comments.map((comment) => {
          const { id, replies } = comment;
          const isExpanded = expandedIds.has(id);
          const isReplying = replyParentId === id;

          return (
            <li
              key={id}
              className="flex flex-col gap-2 border-b border-neutral-200 py-4"
            >
              {comment.isDeleted ? (
                <p className="text-xl text-neutral-400">삭제된 댓글입니다.</p>
              ) : (
                <CommentItem
                  comment={comment}
                  isDeleting={isDeleting}
                  onDelete={handleDelete}
                  isVoting={votingId === id}
                  onVote={handleVote}
                  onReply={() => openReplyForm(id)}
                />
              )}
              {replies.length > 0 && (
                <button
                  type="button"
                  onClick={() => toggleReplies(id)}
                  aria-expanded={isExpanded}
                  className="cursor-pointer self-start text-sm font-bold text-neutral-500"
                >
                  {isExpanded ? '답글 숨기기' : `답글 ${replies.length}개`}
                </button>
              )}
              {(isExpanded || isReplying) && (
                <div className="ml-6 flex flex-col gap-3 border-l-2 border-neutral-200 pl-4">
                  {isExpanded && (
                    <ul className="flex flex-col">
                      {replies.map((reply) => (
                        <li key={reply.id} className="py-2">
                          <CommentItem
                            comment={reply}
                            isDeleting={isDeleting}
                            onDelete={handleDelete}
                            isVoting={votingId === reply.id}
                            onVote={handleVote}
                            compact
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                  {isReplying && (
                    <CommentForm
                      value={replyContent}
                      onChange={setReplyContent}
                      onSubmit={() => createReply(id)}
                      onCancel={() => setReplyParentId(null)}
                      isPending={isCreatingReply}
                      label="답글"
                      rows={1}
                      autoFocus
                      compact
                    />
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
      <CommentForm
        value={content}
        onChange={setContent}
        onSubmit={create}
        isPending={isCreating}
        label="댓글"
        rows={3}
      />
    </section>
  );
};

interface CommentItemProps {
  comment: ReplyType;
  isDeleting: boolean;
  onDelete: (commentId: number) => void;
  isVoting: boolean;
  onVote: (commentId: number, type: CommentVoteType) => void;
  /** 없으면 답글 버튼을 숨김 (답글에는 답글 불가) */
  onReply?: () => void;
  /** 답글용 작은 글씨 */
  compact?: boolean;
}

const CommentItem = ({
  comment: { id, content, createdAt, user, isMine, upCnt, downCnt, myVote },
  isDeleting,
  onDelete,
  isVoting,
  onVote,
  onReply,
  compact,
}: CommentItemProps) => (
  <div className="flex flex-col gap-1">
    <div
      className={`flex items-center gap-3 text-neutral-600 ${compact ? 'text-sm' : ''}`}
    >
      <span className="font-bold text-black">{user.nickname}</span>
      <span>{new Date(createdAt).toLocaleString()}</span>
      <div className="ml-auto flex items-center gap-3 text-sm text-neutral-500">
        <VoteButton
          label="추천"
          count={upCnt}
          active={myVote === 'UP'}
          icon={ThumbUpOutlinedIcon}
          activeIcon={ThumbUpIcon}
          disabled={isVoting}
          onClick={() => onVote(id, 'UP')}
        />
        <VoteButton
          label="비추천"
          count={downCnt}
          active={myVote === 'DOWN'}
          icon={ThumbDownOutlinedIcon}
          activeIcon={ThumbDownIcon}
          disabled={isVoting}
          onClick={() => onVote(id, 'DOWN')}
        />
        {onReply && (
          <button type="button" onClick={onReply} className="cursor-pointer">
            답글
          </button>
        )}
        {isMine && (
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => onDelete(id)}
            className="cursor-pointer disabled:cursor-wait"
          >
            삭제
          </button>
        )}
      </div>
    </div>
    <p
      className={`whitespace-pre-wrap break-words ${compact ? 'text-base' : 'text-xl'}`}
    >
      {content}
    </p>
  </div>
);

interface VoteButtonProps {
  /** "추천" | "비추천" — aria-label과 title에 사용 */
  label: string;
  count: number;
  active: boolean;
  icon: typeof ThumbUpIcon;
  /** 내가 누른 상태일 때 아이콘 */
  activeIcon: typeof ThumbUpIcon;
  disabled: boolean;
  onClick: () => void;
}

/** 답글·삭제 버튼과 같은 크기의 텍스트형 버튼 (글자 크기는 부모를 따른다) */
const VoteButton = ({
  label,
  count,
  active,
  icon: Icon,
  activeIcon: ActiveIcon,
  disabled,
  onClick,
}: VoteButtonProps) => (
  <button
    type="button"
    disabled={disabled}
    aria-pressed={active}
    aria-label={`${label} ${count}`}
    title={active ? `${label} 취소` : label}
    onClick={onClick}
    className={clsx(
      'flex cursor-pointer items-center gap-1 disabled:cursor-wait',
      active && 'font-bold text-black',
    )}
  >
    {active ? <ActiveIcon fontSize="inherit" /> : <Icon fontSize="inherit" />}
    <span>{count}</span>
  </button>
);

interface CommentFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  /** 있으면 취소 버튼을 표시 */
  onCancel?: () => void;
  isPending: boolean;
  /** "댓글" | "답글" — placeholder와 aria-label에 사용 */
  label: string;
  rows: number;
  autoFocus?: boolean;
  /** 답글용 작은 입력창 */
  compact?: boolean;
}

const CommentForm = ({
  value,
  onChange,
  onSubmit,
  onCancel,
  isPending,
  label,
  rows,
  autoFocus,
  compact,
}: CommentFormProps) => (
  <form
    onSubmit={(event) => {
      event.preventDefault();
      if (value.trim()) onSubmit();
    }}
    className="flex flex-col gap-2"
  >
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      maxLength={MAX_COMMENT_LENGTH}
      rows={rows}
      placeholder={`${label}을 입력하세요`}
      aria-label={`${label} 입력`}
      autoFocus={autoFocus}
      className={`resize-none rounded border border-neutral-300 ${compact ? 'p-2 text-base' : 'p-3 text-xl'}`}
    />
    <div className={`flex gap-2 self-end ${compact ? 'text-sm' : ''}`}>
      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className={`cursor-pointer rounded border border-neutral-300 ${compact ? 'px-3 py-1' : 'px-4 py-2'}`}
        >
          취소
        </button>
      )}
      <button
        type="submit"
        disabled={isPending || !value.trim()}
        className={`cursor-pointer rounded bg-black text-white disabled:cursor-not-allowed disabled:bg-neutral-400 ${compact ? 'px-3 py-1' : 'px-4 py-2'}`}
      >
        등록
      </button>
    </div>
  </form>
);
