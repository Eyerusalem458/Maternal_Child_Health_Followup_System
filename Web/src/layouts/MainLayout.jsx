import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";
import Footer from "../components/common/Footer";

const isMobile = () => window.innerWidth <= 768;

// Shared layout: other members pass their own sidebar links
export default function MainLayout({ links }) {
  // expanded by default on desktop, slim rail by default on mobile
  const [open, setOpen] = useState(() => !isMobile());

  return (
    <div className="layout">
      <Header />
      <div className="layout-body">
        <Sidebar
          links={links}
          open={open}
          onToggle={() => setOpen((o) => !o)}
          onNavigate={() => { if (isMobile()) setOpen(false); }}
        />
        {open && <div className="sidebar-backdrop" onClick={() => setOpen(false)} />}
        <main className="layout-content">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
