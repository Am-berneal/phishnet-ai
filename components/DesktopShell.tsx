import Sidebar from './Sidebar';
import PageTransition from './PageTransition';

export default function DesktopShell({
  title,
  description,
  right,
  children,
}: {
  title: string;
  description: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-surface-container-lowest border-b border-outline-variant px-2xl py-lg flex items-center justify-between gap-lg">
          <div className="flex flex-col gap-xs">
            <h1 className="font-headline text-headline-md text-on-surface">{title}</h1>
            <p className="font-body text-body-sm text-on-surface-variant">{description}</p>
          </div>
          {right}
        </header>
        <main className="p-2xl flex flex-col gap-xl min-w-0">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </div>
  );
}
