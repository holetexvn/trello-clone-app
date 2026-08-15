import { boardsApi } from '@/features/boards/api';
import { boardKeys, useBoard } from '@/features/boards/queries';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_app/boards/$boardId')({
  component: BoardDetailPage,
  loader: ({ context, params }) => {
    context.queryClient.ensureQueryData({
      queryKey: boardKeys.detail(params.boardId),
      queryFn: () => boardsApi.getById(params.boardId),
    });
  },
});

function BoardDetailPage() {
  const { boardId } = Route.useParams();
  const { data: board } = useBoard(boardId);

  if (!board) return null;

  return (
    <div className="relative min-h-full">
      <div className="relative p-6">
        <h1 className="text-2xl font-bold drop-shadow">Board {board.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground drop-shadow">
          Lists will appear here {board.members.length} members
        </p>
      </div>
    </div>
  );
}
