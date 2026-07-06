interface LayoutProps {
  children: React.ReactNode;
}

function UserLayout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col mx-auto w-full max-w-330">
      <nav className="text-xl bg-rose-400 text-white">
        I am UserLayout
      </nav>
      {children}
    </div>
  );
}

export default UserLayout;
