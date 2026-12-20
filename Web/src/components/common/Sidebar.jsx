import { NavLink } from "react-router-dom";

// links: [{ to: "/professional", label: "Dashboard", end?: true, icon?: <svg/> }]  (icon falls back to the first letter)
// open: expanded or collapsed rail. onToggle: hamburger click. onNavigate: after a link click.
export default function Sidebar({ links, open = true, onToggle, onNavigate }) {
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
          <span className="bars"><i /><i /><i /></span>
          <span className="side-text">Menu</span>
        </button>

        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            title={l.label}
            onClick={onNavigate}
            className={({ isActive }) => (isActive ? "side-link active" : "side-link")}
          >
            <span className="side-ico">{l.icon || l.label.charAt(0)}</span>
            <span className="side-text">{l.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
