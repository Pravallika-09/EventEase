
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { CalendarDays, LayoutDashboard } from "lucide-react";

function Navbar() {
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <div
                className="navbar-logo"
                onClick={() => navigate("/")}
                style={{ cursor: "pointer" }}
            >
                <CalendarDays size={27} />
                <span>EventEase</span>
            </div>

            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/dashboard">
                    <LayoutDashboard size={17} />
                    Dashboard
                </Link>
                <Link to="/events">Events</Link>
            </div>
        </nav>
    );
}

export default Navbar;
