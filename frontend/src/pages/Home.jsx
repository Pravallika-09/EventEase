
import React from "react";
import { Link } from "react-router-dom";
import { CalendarDays, ArrowRight, Sparkles } from "lucide-react";

function Home() {
    return (
        <div className="simple-home">

            <div className="home-content">
                <div className="home-icon">
                    <CalendarDays size={35} />
                </div>

                <span className="home-tag">
                    <Sparkles size={15} />
                    EVENT MANAGEMENT SYSTEM
                </span>

                <h1>
                    Welcome to <span>EventEase</span>
                </h1>

                <p>
                    Plan, organize, and manage your events in one place.
                    Explore upcoming events, manage event details,
                    and keep track of bookings with ease.
                </p>

                <div className="home-buttons">
                    <Link to="/events" className="home-explore-btn">
                        Explore Events <ArrowRight size={18} />
                    </Link>

                    <Link to="/dashboard" className="home-dashboard-btn">
                        View Dashboard
                    </Link>
                </div>
            </div>

        </div>
    );
}

export default Home;
