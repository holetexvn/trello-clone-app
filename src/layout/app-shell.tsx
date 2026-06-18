import { Outlet } from '@tanstack/react-router';
import Sidebar from './sidebar';
import Topbar from './topbar';

const AppShell = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
export default AppShell;
