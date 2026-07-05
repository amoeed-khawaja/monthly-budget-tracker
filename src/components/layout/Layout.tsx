import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';

export function Layout() {
  return (
    <div className="app-layout">
      <main className="app-layout__main">
        <Outlet />
      </main>
      <Navbar />
    </div>
  );
}
