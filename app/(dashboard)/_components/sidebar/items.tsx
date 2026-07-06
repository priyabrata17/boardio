"use client";
import Image from "next/image";
import { useOrganization, useOrganizationList } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import type { IItemprops } from "@/types/type";
import Hint from "@/components/hint";

export default function Items({ id, name, imageUrl }: IItemprops) {
  const { organization } = useOrganization();
  const { setActive } = useOrganizationList();

  const isActive = organization?.id === id;
  const handleClick = () => {
    if (isActive) return;
    if (!setActive) return;
    setActive({ organization: id });
  };

  return (
    <div className="aspect-square relative w-10">
      <Hint label={name} side="right" sideOffset={1}>
        <Image
          fill
          src={imageUrl}
          alt={name}
          onClick={handleClick}
          className={cn(
            "cursor-pointer rounded-md opacity-75 hover:opacity-100 transition",
            isActive && "opacity-100",
          )}
        />
      </Hint>
    </div>
  );
}
