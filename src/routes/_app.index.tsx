import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import BoardCard from '@/features/boards/components/board-card';
import CreateBoardDialog from '@/features/boards/components/create-board-dialog';
import { useBoards } from '@/features/boards/queries';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_app/')({
  component: BoardsPage,
});

function BoardGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <Skeleton key={index} className="h-24 rounded-lg" />
      ))}
    </div>
  );
}

function BoardsPage() {
  const { data, isPending, isError, refetch } = useBoards();
  const boards = data?.boards ?? [];
  return (
    <div className="p-6">
      <div className='flex mb-4 items-center justify-between'>
        <h1 className="text-2xl font-bold mb-4">My Boards</h1>
        <CreateBoardDialog />
      </div>
      {isPending ? (
        <BoardGridSkeleton />
      ) : isError ? (
        <div className="flex flex-col items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
          <p className="text-sm text-destructive">Couldn't load your boards.</p>
          <Button size="sm" variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : boards.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center">
          <p className="text-sm text-muted-foreground">
            No boards yet. Create your first one!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {boards.map((b) => (
            <BoardCard key={b._id} board={b} />
          ))}
        </div>
      )}
    </div>
  );
}
