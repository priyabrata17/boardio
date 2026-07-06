import Navbar from "./_components/navbar";
import OrganizationSidebar from "./_components/organizationSidebar";
import Sidebar from "./_components/sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <main className="h-screen">
      <Sidebar />
      <div className="pl-[65px] h-full">
        <div className="flex gap-x-3 h-full">
          <OrganizationSidebar />
          <div className="h-full flex-1 ">
            <Navbar />

            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
