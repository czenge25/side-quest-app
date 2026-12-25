import { NavLink } from "react-router-dom"

const navigationLinks = [
  { path: "/", label: "Home" },
  { path: "/profile", label: "Profile" },
  { path: "/discover", label: "Discover" },
  { path: "/quest", label: "My Quest" },
  { path: "/party", label: "My Party" },
  { path: "/events", label: "Events" },
  { path: "/messages", label: "Messages" },
];

function Sidebar() {
    return (
        <aside className="sidebar">
            <nav className="sidebar-nav">
                {navigationLinks.map((link) => (
                    <NavLink key={link.path} to={link.path} end={link.path === "/"}>
                        {link.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}

export default Sidebar;