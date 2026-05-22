import { Header } from "@/components/layout/Header";

interface DashboardShellProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function DashboardShell({
  title,
  description,
  children,
}: DashboardShellProps) {
  return (
    <>
      <Header title={title} description={description} />
      <main className="flex-1 p-4 lg:p-6">{children}</main>
    </>
  );
}
