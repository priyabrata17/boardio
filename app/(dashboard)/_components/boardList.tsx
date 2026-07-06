"use client";

import { useQuery } from "convex/react";
import EmptyBoards from "./emptyBoard";
import EmptyFavorites from "./emptyFavorites";
import EmptySearch from "./emptySearch";
import { api } from "@/convex/_generated/api";
import BoardCard from "./boardCard/index";
import { NewBoardButton } from "./newBoardButton";

interface BoardListProps {
  orgId: string;
  query: {
    search?: string | null;
    favorites?: string | null;
  };
}

export default function BoardList({ orgId, query }: BoardListProps) {
  const data = useQuery(api.boards.get, {
  orgId,
  search: query.search ?? undefined,
  favorites: query.favorites ?? undefined,
});
  console.log("board data: ", data);

  if (data === undefined) {
    return (
      <div>
        <h2 className="text-3xl">
          {query.favorites ? "Favorite boards" : "Team boards"}
        </h2>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 
        gap-5 mt-8 pb-10"
        >
          <NewBoardButton orgId={orgId} disabled />
          <BoardCard.Skeleton />
          <BoardCard.Skeleton />
          <BoardCard.Skeleton />
          <BoardCard.Skeleton />
        </div>
      </div>
    );
  }

  if (data === undefined) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!data.length && query.search) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <EmptySearch />
      </div>
    );
  }

  if (!data.length && query.favorites) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <EmptyFavorites />
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <EmptyBoards />
      </div>
    );
  }

  // Data exists
  return (
    <div>
      <h2>{query.favorites ? "Favorite Boards" : "Team Boards"}</h2>
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 
        gap-5 mt-8 pb-10"
      >
        <NewBoardButton orgId={orgId} />
        {data?.map((board) => (
          <BoardCard
            key={board._id}
            id={board._id}
            title={board.title}
            imageUrl={board.imageUrl}
            authorId={board.authorId}
            authorName={board.authorName}
            createdAt={board._creationTime}
            orgId={board.orgId}
            isFavorite={board.isFavorite}
          />
        ))}
      </div>
    </div>
  );
}