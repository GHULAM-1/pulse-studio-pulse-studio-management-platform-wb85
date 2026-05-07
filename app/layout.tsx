import './globals.css';
import { Sidebar } from '@/components/Sidebar';

export const metadata = {
  title: 'Pulse Studio Management Platform',
  description: 'Manage your studio’s schedule, members, and more with ease.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100">
        <div className="flex h-screen">
          <Sidebar />
          <main className="flex-1 px-8 py-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
