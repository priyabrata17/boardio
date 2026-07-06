"use client";

import { useOrganizationList } from "@clerk/nextjs";
import Items from "./items";

export default function OrgList() {
  const { userMemberships } = useOrganizationList({
    userMemberships: {
      infinite: true,
    },
  });
  
  console.log("Org List: ",userMemberships);
  if (!userMemberships?.data?.length) return null;
  return (
    <ul className="space-y-4">
      {userMemberships?.data?.map((membership) => (
          <Items
          key={membership?.organization?.id}
          id={membership?.organization?.id}
          name={membership?.organization?.name}
          imageUrl={membership?.organization?.imageUrl} />
      ))}
    </ul>
  );
}
