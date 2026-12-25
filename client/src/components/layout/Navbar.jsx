import { NavLink } from "react-router-dom"

import SearchBar from "../ui/SearchBar"

function Navbar() {
    return (
        <header className="navbar">
            <NavLink to="/">
                <h2>SideQuest</h2>
            </NavLink>

            <SearchBar />

            <nav className="navbar-links" aria-label="Account navigation">
                <NavLink to="/profile">Profile</NavLink>
            </nav>
        </header>
    )
}

export default Navbar;