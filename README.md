# EventEase – Event Management System

## Project Overview

EventEase is a web-based Event Management System developed using the MERN stack. It helps users create, organize, browse, and manage events through a centralized platform.

The application also allows users to book seats for events and track booking information.

## Features

- Create new events.
- View all available events.
- Search events by title.
- Filter events by category.
- View detailed event information.
- Edit and delete events.
- Book seats for events.
- Automatically update available seats after booking.
- View booking records.
- Dashboard to monitor event information.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- React Router
- Lucide React

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

## Project Structure

```text
project/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── backend/
│   ├── config/
│   ├── controller/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd project
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node server.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## Application Architecture

EventEase follows a client-server architecture.

1. React.js provides the user interface.
2. Axios sends HTTP requests to the backend.
3. Node.js and Express.js handle API requests and business logic.
4. Mongoose communicates with MongoDB.
5. MongoDB stores event and booking information.

## Future Enhancements

- User authentication and authorization.
- Online payment integration.
- Email booking confirmations.
- Event reminders and notifications.

## Screenshots

Add screenshots of the following pages:

- Home Page
- Dashboard
- Browse Events
- Create Event
- Event Details
- Bookings Page

## Developer

Developed as a MERN Stack project.