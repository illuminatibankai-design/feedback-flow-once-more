import type { ReactNode } from 'react';
import BottomNav from '@/components/layout/bottom-nav';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 pb-24 pt-4">{children}</main>
      <BottomNav />
    </div>
  );
}
