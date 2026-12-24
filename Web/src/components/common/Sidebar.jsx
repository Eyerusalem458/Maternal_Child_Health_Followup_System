
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

// Supports both grouped and normal sidebar links.
function SidebarGroup({ group, renderLink }) {
  const { pathname } = useLocation();

  const active = group.children.some((c) =>
    pathname.startsWith(c.to)
  );

  const [open, setOpen] = useState(active);

  return (
    <>
      <button
        type="button"
        className="side-link"
        title={group.label}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        style={{
          border: 0,
          background: "transparent",
          font: "inherit",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <span className="side-ico">{group.icon}</span>
        <span className="side-text">
          {group.label} {open ? "▾" : "▸"}
        </span>
      </button>

      {open && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "inherit",
            paddingLeft: 14,
          }}
        >
          {group.children.map(renderLink)}
        </div>
      )}
    </>
  );
}

export default function Sidebar({
  links,
  open = true,
  onToggle,
  onNavigate,
}) {
  const renderLink = (l) => (
    <NavLink
      key={l.to}
      to={l.to}
      end={l.end}
      title={l.label}
      onClick={onNavigate}
      className={({ isActive }) =>
        isActive ? "side-link active" : "side-link"
      }
    >
      <span className="side-ico">
        {l.icon || l.label.charAt(0)}
      </span>
      <span className="side-text">{l.label}</span>
    </NavLink>
  );

  return (
    <aside className={`sidebar-slot ${open ? "" : "collapsed"}`}>
      <nav className="sidebar">
        <button
          type="button"
          className="side-toggle"
          onClick={onToggle}
          aria-label={open ? "Collapse menu" : "Expand menu"}
          aria-expanded={open}
        >
          <span className="bars">
            <i />
            <i />
            <i />
          </span>
          <span className="side-text">Menu</span>
        </button>

        {links.map((l) =>
          l.children ? (
            <SidebarGroup
              key={l.label}
              group={l}
              renderLink={renderLink}
            />
          ) : (
            renderLink(l)
          )
        )}
      </nav>
    </aside>
  );
}
