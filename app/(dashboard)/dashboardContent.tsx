"use client";

import { useOrganization } from "@clerk/nextjs";
import { useSearchParams } from "next/navigation";
import EmptyOrg from "./_components/emptyOrg";
import BoardList from "./_components/boardList";

export default function DashboardContent() {
  const { organization } = useOrganization();
  const searchParams = useSearchParams();

  const search = searchParams.get("search");
  const favorites = searchParams.get("favorites");

  return (
    <div className="flex flex-1 h-full p-6">
      {/* {JSON.stringify({ search, favorites })} */}
      {!organization ? (
        <EmptyOrg />
      ) : (
        <div className="flex-1 w-full">
          <BoardList
            orgId={organization.id}
            query={{
              search,
              favorites,
            }}
          />
        </div>
      )}
    </div>
  );
}

// "use client";

// import { useOrganization } from "@clerk/nextjs";
// import EmptyOrg from "./_components/emptyOrg";

// interface DashboardPageProps {
//   searchParams: Promise<{
//     search?: string;
//     favorites?: string;
//   }>;
// }

// export default async function DashboardContent({ searchParams }: DashboardPageProps) {
//   const { organization } = useOrganization();
//   const params = await searchParams;
//   return (
//     <div className="flex flex-1 h-[calc(100%-80px)] p-6">
//       {JSON.stringify(params)}
//       {!organization ? <EmptyOrg /> : <p>Board List</p>}
//     </div>
//   );
// }
