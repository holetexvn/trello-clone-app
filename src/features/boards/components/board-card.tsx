import { Link } from '@tanstack/react-router';

export interface BoardCardData {
  _id: string;
  title: string;
  isImage: boolean;
  backgroundImageLink: string;
}

const BoardCard = ({ board }: { board: BoardCardData }) => {
  return (
    <Link
      to="/boards/$boardId"
      params={{ boardId: board._id }}
      preload='intent'
      className="group relative flex h-24 flex-col justify-end overflow-hidden rounded-lg border p-3 shadow-sm"
    >
      {board.isImage ? (
        <img
          src={board.backgroundImageLink}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{ background: board.backgroundImageLink }}
        />
      )}
      <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />
      <span className="relative font-semibold text-white drop-shadow">
        {board.title}
      </span>
    </Link>
  );
};
export default BoardCard;
