"use client";

// import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useOrganization } from "@clerk/nextjs";
import { useApiMutation } from "@/hooks/useApiMutation";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function EmptyBoards() {
  const { mutate, pending } = useApiMutation(api.board.create);
  const { organization } = useOrganization();
  const router = useRouter();

  const handleClick = () => {
    if (!organization) return;
    mutate({
      orgId: organization.id,
      title: "Untitled",
    })
      .then((id) => {
        toast.success("Board created sucessfully");
        //redirect to board/id
        router.push(`/board/${id}`);
      })
      .catch(() => toast.error("failed to create board!"));
  };
  return (
    <div className="h-full flex flex-col justify-center items-center">
      <Image src={"/note.svg"} alt="empty" width={110} height={110} />

      <h2 className="text-2xl font-semibold mt-6 capitalize">
        Create your first board
      </h2>
      <p className="text-muted-foreground text-sm mt-2">
        Start by creating a board for your organization
      </p>
      <div className="mt-6">
        <Button disabled={pending} onClick={handleClick} size={"lg"}>
          Create Board
        </Button>
      </div>
    </div>
  );
}
