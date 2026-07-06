import { Room } from "@/components/room";

import { Canvas } from "./_components/canvas";
import Loader from "@/components/loaders/Loader";
// import { Divide } from "lucide-react";

interface BoardIdPageProps {
  params: Promise<{
    boardId: string;
  }>;
}

export default async function BoardIdPage({ params }: BoardIdPageProps) {
  const { boardId } = await params;

  return (
    <Room
      roomId={boardId}
      fallback={
        <div className="h-screen flex justify-center items-center">
          <Loader />
        </div>
      }
    >
      <Canvas boardId={boardId} />
    </Room>
  );
}
