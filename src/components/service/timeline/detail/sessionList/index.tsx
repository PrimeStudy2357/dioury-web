import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Dropdown } from '../../../../common/Dropdown';
import { Pagination } from '../../../../common/Pagination';
import { useSessionListQuery } from '../../../../../hooks/query/useSessionListQuery';

interface SessionListProps {
  timelineId: number;
  canWrite: boolean;
}

export const SessionList = ({ timelineId, canWrite }: SessionListProps) => {
  const [page, setPage] = useState(1);

  const { data } = useSessionListQuery({ timelineId, page });

  const sessions = data?.sessions ?? [];

  return (
    <section className="flex flex-col px-6 pt-12 pb-8">
      <div className="flex justify-between text-2xl font-bold pb-9">
        <span>세션 목록</span>
        <div className="flex gap-4 items-center">
          <Dropdown
            value="RECENT"
            options={[{ value: 'RECENT', label: '최신순' }]}
            onChange={() => {}}
          />
          {canWrite ? (
            <Link
              to="/timeline/$timelineId/session/create"
              params={{ timelineId: String(timelineId) }}
              className="cursor-pointer text-2xl font-bold text-white bg-black px-12 py-1"
            >
              새 세션
            </Link>
          ) : (
            <button
              type="button"
              disabled
              title="FRIEND 등급 이상만 세션을 작성할 수 있습니다."
              className="cursor-not-allowed text-2xl font-bold text-white bg-neutral-400 px-12 py-1"
            >
              새 세션
            </button>
          )}
        </div>
      </div>
      <div>
        <table className="w-full text-center">
          <thead>
            <tr className="text-2xl font-bold">
              <th className="pb-4">생성일</th>
              <th className="pb-4">제목</th>
              <th className="pb-4">생성자</th>
              <th className="pb-4">장소</th>
              <th className="pb-4">참여자</th>
              <th className="pb-4">조회</th>
              <th className="pb-4">반응</th>
            </tr>
          </thead>
          <tbody className="text-xl">
            {sessions.map((session) => (
              <tr key={session.id}>
                <td className="py-3">
                  {new Date(session.createdAt).toLocaleDateString()}
                </td>
                <td className="py-3">
                  <Link
                    to="/timeline/$timelineId/session/$sessionId"
                    params={{
                      timelineId: String(timelineId),
                      sessionId: String(session.id),
                    }}
                    className="font-bold underline"
                  >
                    {!session.isPublic && (
                      <span aria-label="비공개" title="비공개 세션">
                        🔒{' '}
                      </span>
                    )}
                    {session.title}
                  </Link>
                  {session.commentCnt > 0 && (
                    <span
                      aria-label={`댓글 ${session.commentCnt}개`}
                      title={`댓글 ${session.commentCnt}개`}
                      className="ml-1 text-emerald-700"
                    >
                      [{session.commentCnt}]
                    </span>
                  )}
                </td>
                <td className="py-3">{session.writerNickname}</td>
                <td className="py-3">{session.place}</td>
                <td className="py-3">{session.participantCnt}</td>
                <td className="py-3">{session.viewCnt}</td>
                <td className="py-3">{session.reactionCnt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sessions.length === 0 && (
        <div className="flex text-md items-center justify-center w-full py-12">
          등록된 세션이 없습니다.
        </div>
      )}
      <div className="flex justify-end">
        <Pagination
          currentPage={page}
          totalPages={data?.pagination.totalPages ?? 1}
          onPageChange={setPage}
        />
      </div>
    </section>
  );
};
