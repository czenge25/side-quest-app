import { Outlet } from "react-router-dom"

import Navbar from "./Navbar"
import Sidebar from "./Sidebar"

import "../../styles/layout.css"

function Layout() {
    return (
        <div className="app-layout">
            <Navbar />

            <div className="layout-container">
                <Sidebar />
                <main className="main-content">
                    <Outlet />
                </main>

                <aside className="right-sidebar">
                    <h3>Today's Quest</h3>
                    <h3>Campus Events</h3>
                </aside>
            </div>
        </div>
    )
}

export default Layout;