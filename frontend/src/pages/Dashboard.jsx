
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    CalendarDays,
    Users,
    Ticket,
    TrendingUp,
    MapPin,
    Clock,
    Plus,
    ArrowUpRight
} from "lucide-react";

import { getAllEvents } from "../services/eventService";
import Sidebar from "../components/Sidebar";

function Dashboard() {
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const data = await getAllEvents();
                setEvents(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Dashboard error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingEvents = events
        .filter(event => new Date(event.date) >= today)
        .sort((a, b) => new Date(a.date) - new Date(b.date));

    const recentEvents = [...events]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 4);

    const totalEvents = events.length;

    const totalSeats = events.reduce(
        (sum, event) => sum + Number(event.capacity || 0), 0
    );

    const availableSeats = events.reduce(
        (sum, event) => sum + Number(event.availableSeats || 0), 0
    );

    const bookedSeats = totalSeats - availableSeats;

    const occupancy = totalSeats > 0
        ? Math.round((bookedSeats / totalSeats) * 100)
        : 0;

    const stats = [
        {
            title: "Total Events",
            value: totalEvents,
            icon: CalendarDays,
            color: "#6654d9",
            background: "#eeeaff",
            detail: "Events created"
        },
        {
            title: "Upcoming Events",
            value: upcomingEvents.length,
            icon: Clock,
            color: "#168b78",
            background: "#e4f8f3",
            detail: "Events scheduled"
        },
        {
            title: "Total Seats",
            value: totalSeats.toLocaleString(),
            icon: Ticket,
            color: "#e49a32",
            background: "#fff4df",
            detail: "Total capacity"
        },
        {
            title: "Booked Seats",
            value: bookedSeats.toLocaleString(),
            icon: Users,
            color: "#df6380",
            background: "#ffedf1",
            detail: "Seats reserved"
        }
    ];

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-page dashboard-main-content">

                {loading ? (
                    <div className="dashboard-loading">
                        Loading dashboard...
                    </div>
                ) : (
                    <>
                        <section className="dashboard-welcome">
                            <div>
                                <p className="dashboard-label">OVERVIEW</p>
                                <h1>Dashboard</h1>
                                <p className="welcome-text">
                                    Welcome back! Here's what's happening with your events.
                                </p>
                            </div>

                            <button
                                className="dashboard-add-btn"
                                onClick={() => navigate("/add-event")}
                            >
                                <Plus size={19} />
                                Create Event
                            </button>
                        </section>

                        <section className="dashboard-stats">
                            {stats.map((stat, index) => {
                                const Icon = stat.icon;

                                return (
                                    <div className="stat-card" key={index}>
                                        <div
                                            className="stat-icon"
                                            style={{
                                                color: stat.color,
                                                background: stat.background
                                            }}
                                        >
                                            <Icon size={25} />
                                        </div>

                                        <p>{stat.title}</p>
                                        <h2>{stat.value}</h2>
                                        <span>{stat.detail}</span>
                                    </div>
                                );
                            })}
                        </section>

                        <section className="dashboard-middle">
                            <div className="occupancy-card">
                                <div className="section-heading">
                                    <div>
                                        <h2>Booking Overview</h2>
                                        <p>Overall seat booking statistics</p>
                                    </div>
                                    <TrendingUp size={24} color="#6654d9" />
                                </div>

                                <div className="occupancy-number">
                                    <h1>{occupancy}%</h1>
                                    <span>Seat Occupancy</span>
                                </div>

                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${occupancy}%` }}
                                    />
                                </div>

                                <div className="seat-summary">
                                    <div>
                                        <span className="dot booked-dot"></span>
                                        <span>Booked Seats</span>
                                        <strong>{bookedSeats.toLocaleString()}</strong>
                                    </div>

                                    <div>
                                        <span className="dot available-dot"></span>
                                        <span>Available Seats</span>
                                        <strong>{availableSeats.toLocaleString()}</strong>
                                    </div>
                                </div>
                            </div>

                            <div className="quick-actions-card">
                                <h2>Quick Actions</h2>
                                <p>Manage your events easily.</p>

                                <button onClick={() => navigate("/add-event")}>
                                    <span className="action-icon purple-action">
                                        <Plus size={21} />
                                    </span>
                                    <span>
                                        <strong>Create New Event</strong>
                                        <small>Add an event to your platform</small>
                                    </span>
                                    <ArrowUpRight size={19} />
                                </button>

                                <button onClick={() => navigate("/events")}>
                                    <span className="action-icon green-action">
                                        <CalendarDays size={21} />
                                    </span>
                                    <span>
                                        <strong>Explore All Events</strong>
                                        <small>View and manage your events</small>
                                    </span>
                                    <ArrowUpRight size={19} />
                                </button>
                            </div>
                        </section>

                        <section className="dashboard-events">
                            <div className="events-section-heading">
                                <div>
                                    <h2>Upcoming Events</h2>
                                    <p>Take a look at your scheduled events.</p>
                                </div>

                                <button onClick={() => navigate("/events")}>
                                    View All <ArrowUpRight size={17} />
                                </button>
                            </div>

                            {upcomingEvents.length === 0 ? (
                                <div className="dashboard-empty">
                                    No upcoming events. Create your first event!
                                </div>
                            ) : (
                                <div className="upcoming-grid">
                                    {upcomingEvents.slice(0, 3).map(event => (
                                        <div className="upcoming-card" key={event._id}>
                                            <div className="event-card-top">
                                                <span className="event-category">
                                                    {event.category}
                                                </span>
                                                <CalendarDays size={21} color="#6654d9" />
                                            </div>

                                            <h3>{event.title}</h3>

                                            <p className="event-location">
                                                <MapPin size={16} />
                                                {event.venue}
                                            </p>

                                            <div className="event-card-bottom">
                                                <span>{formatDate(event.date)}</span>
                                                <span>{event.availableSeats} seats left</span>
                                            </div>

                                            <button
                                                onClick={() => navigate(`/event/${event._id}`)}
                                            >
                                                View Details
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>

                        <section className="recent-events-section">
                            <div className="events-section-heading">
                                <div>
                                    <h2>Recent Events</h2>
                                    <p>Your event activity at a glance.</p>
                                </div>
                            </div>

                            {recentEvents.length === 0 ? (
                                <div className="dashboard-empty">
                                    No events have been created yet.
                                </div>
                            ) : (
                                <div className="recent-events-table">
                                    <div className="recent-table-header">
                                        <span>Event Name</span>
                                        <span>Category</span>
                                        <span>Date</span>
                                        <span>Available Seats</span>
                                    </div>

                                    {recentEvents.map(event => (
                                        <div className="recent-table-row" key={event._id}>
                                            <strong>{event.title}</strong>
                                            <span>{event.category}</span>
                                            <span>{formatDate(event.date)}</span>
                                            <span>{event.availableSeats}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}

export default Dashboard;
