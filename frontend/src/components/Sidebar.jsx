
import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    CalendarDays,
    PlusCircle,
    Ticket,
    House
} from "lucide-react";

function Sidebar() {
    const location = useLocation();

    const menuItems = [
        { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
        { name: "Browse Events", path: "/events", icon: CalendarDays },
        { name: "Create Event", path: "/add-event", icon: PlusCircle },
        { name: "Bookings", path: "/bookings", icon: Ticket },
        { name: "Home", path: "/", icon: House }
    ];

    return (
        <aside className="app-sidebar">
            <Link to="/" className="sidebar-brand">
                <CalendarDays size={27} />
                <span>EventEase</span>
            </Link>

            <p className="sidebar-heading">MAIN MENU</p>

            <nav className="sidebar-menu">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const active = location.pathname === item.path;

                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={active ? "sidebar-link active" : "sidebar-link"}
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="sidebar-bottom">
                <p>EventEase</p>
                <span>Manage your events with ease.</span>
            </div>
        </aside>
    );
}

export default Sidebar;
