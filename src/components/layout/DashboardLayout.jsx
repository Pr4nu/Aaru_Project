import Sidebar from './Sidebar';
import BottomNav from './BottomNav';

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen surface-base">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 lg:p-10 pb-24 lg:pb-10 overflow-x-hidden">
        <div className="max-w-[1600px] mx-auto">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
