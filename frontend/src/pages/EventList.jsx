
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Search,
    CalendarDays,
    Plus
} from "lucide-react";

import {
    getAllEvents,
    deleteEvent
} from "../services/eventService";

import EventCard from "../components/EventCard";
import Sidebar from "../components/Sidebar";

function EventList() {
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const fetchEvents = async () => {
        try {
            const data = await getAllEvents();
            setEvents(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error fetching events:", error);
            alert("Unable to load events.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this event?")) {
            return;
        }

        try {
            await deleteEvent(id);

            setEvents((previousEvents) =>
                previousEvents.filter((event) => event._id !== id)
            );

            alert("Event deleted successfully!");
        } catch (error) {
            alert("Failed to delete event.");
        }
    };

    const categories = [
        "All",
        ...new Set(
            events.map((event) => event.category).filter(Boolean)
        )
    ];

    const filteredEvents = events.filter((event) => {
        const matchesSearch = (event.title || "")
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesCategory =
            category === "All" || event.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="event-list-layout">
            <Sidebar />

            <main className="event-list-main">

                <div className="browse-page">

                    {/* PAGE HEADER */}
                    <div className="browse-header">
                        <div>
                            <span className="browse-label">
                                DISCOVER
                            </span>

                            <h1>Browse Events</h1>

                            <p>
                                Explore and manage all your events in one place.
                            </p>
                        </div>

                        <button
                            className="browse-add-btn"
                            onClick={() => navigate("/add-event")}
                        >
                            <Plus size={19} />
                            Add New Event
                        </button>
                    </div>

                    {/* SEARCH AND FILTER */}
                    <div className="browse-filter-section">

                        <div className="browse-search">
                            <Search size={20} />

                            <input
                                type="text"
                                placeholder="Search events by title..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            className="browse-category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            {categories.map((item) => (
                                <option key={item} value={item}>
                                    {item === "All"
                                        ? "All Categories"
                                        : item}
                                </option>
                            ))}
                        </select>

                    </div>

                    {/* EVENT COUNT */}
                    <div className="browse-results-heading">
                        <div>
                            <h2>Available Events</h2>
                            <p>
                                {filteredEvents.length} events found
                            </p>
                        </div>

                        <CalendarDays size={24} />
                    </div>

                    {/* EVENT LIST */}
                    {loading ? (
                        <p className="browse-message">
                            Loading events...
                        </p>
                    ) : filteredEvents.length === 0 ? (
                        <div className="browse-empty">
                            <CalendarDays size={40} />

                            <h3>
                                {events.length === 0
                                    ? "No events available"
                                    : "No matching events found"}
                            </h3>

                            <p>
                                {events.length === 0
                                    ? "Create your first event to get started."
                                    : "Try changing your search or category."}
                            </p>
                        </div>
                    ) : (
                        <div className="event-list-grid">
                            {filteredEvents.map((event) => (
                                <EventCard
                                    key={event._id}
                                    event={event}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    )}

                </div>
            </main>
        </div>
    );
}

export default EventList;
