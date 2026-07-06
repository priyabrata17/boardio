import { Suspense } from "react";
import DashboardContent from "./dashboardContent";

export default function DashboardPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DashboardContent />
    </Suspense>
  );
}