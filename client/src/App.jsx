import { Routes, Route, Link } from "react-router-dom"

import Home from "./pages/Home"
import Profile from "./pages/Profile"
import Discover from "./pages/Discover"
import Quest from "./pages/Quest"
import Party from "./pages/Party"
import Events from "./pages/Events"
import Messages from "./pages/Messages"

const navigationLinks = [
  { path: "/", label: "Home" },
  { path: "/profile", label: "Profile" },
  { path: "/discover", label: "Discover" },
  { path: "/quest", label: "My Quest" },
  { path: "/party", label: "My Party" },
  { path: "/events", label: "Events" },
  { path: "/messages", label: "Messages" },
];

function App() {
  return (
    <>
      <nav>
        {navigationLinks.map((link) => (
          <Link key={link.path} to={link.path}>
            {link.label}
          </Link>
        ))}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/quest" element={<Quest />} />
        <Route path="/party" element={<Party />} />
        <Route path="/events" element={<Events />} />
        <Route path="/messages" element={<Messages />} />
        <Route 
          path="*"
          element={<h1>404 - Page Not Found</h1>}
        />
      </Routes>
    </>
  );
}

export default App;