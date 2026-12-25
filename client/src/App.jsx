import { Routes, Route } from "react-router-dom"

import Layout from "./components/layout/Layout"

import Home from "./pages/Home"
import Profile from "./pages/Profile"
import Discover from "./pages/Discover"
import Quest from "./pages/Quest"
import Party from "./pages/Party"
import Events from "./pages/Events"
import Messages from "./pages/Messages"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="profile" element={<Profile />} />
          <Route path="discover" element={<Discover />} />
          <Route path="quest" element={<Quest />} />
          <Route path="party" element={<Party />} />
          <Route path="events" element={<Events />} />
          <Route path="messages" element={<Messages />} />
          
          <Route 
            path="*"
            element={<h1>404 - Page Not Found</h1>}
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;