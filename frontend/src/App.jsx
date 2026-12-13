
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import EventList from "./pages/EventList";
import AddEvent from "./pages/AddEvent";
import EditEvent from "./pages/EditEvent";
import EventDetails from "./pages/EventDetails";
import Bookings from "./pages/Bookings";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/events" element={<EventList />} />
                <Route path="/add-event" element={<AddEvent />} />
                <Route path="/edit-event/:id" element={<EditEvent />} />
                <Route path="/event/:id" element={<EventDetails />} />
                <Route path="/bookings" element={<Bookings />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
