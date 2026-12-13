# EventEase – MERN Stack Event Management System

## 1. Project Overview

EventEase is a web-based Event Management System developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application provides a centralized platform to create, organize, browse, and manage events. Users can view event details, search and filter events, book seats, and track their booking information.

EventEase also manages event seat availability automatically whenever a booking is made.

## 2. Features

### Event Management
- Create new events.
- View all available events.
- Search events by title.
- Filter events by category.
- View detailed event information.
- Edit existing events.
- Delete events.

### Booking Management
- Book seats for available events.
- Enter customer name and email.
- Select the number of seats.
- Automatically update available seats after successful booking.
- Prevent bookings when sufficient seats are unavailable.
- View all booking records.

### Dashboard
- View event statistics.
- Monitor event information.
- View upcoming events.
- Access event management features.

## 3. Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM
- Lucide React

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm
- Code0 (AI coding assistant)

## 4. Project Structure

```text
EventEase/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controller/
│   │   ├── bookingController.js
│   │   └── eventController.js
│   │
│   ├── models/
│   │   ├── Booking.js
│   │   └── Event.js
│   │
│   ├── routes/
│   │   ├── bookingRoutes.js
│   │   └── eventRoutes.js
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── EventCard.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EventList.jsx
│   │   │   ├── AddEvent.jsx
│   │   │   ├── EditEvent.jsx
│   │   │   ├── EventDetails.jsx
│   │   │   └── Bookings.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── eventService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 5. Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Pravallika-09/EventEase.git
cd EventEase
```

### Step 2: Backend Setup

Open a terminal and navigate to the backend folder.

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Add your own MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Do not upload your `.env` file or database credentials to GitHub.

Start the backend server:

```bash
node server.js
```

The backend runs at:

```text
http://localhost:5000
```

### Step 3: Frontend Setup

Open another terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite:

```text
http://localhost:5173
```

## 6. Application Architecture

EventEase follows a client-server architecture.

1. **React.js:** Provides the user interface and handles user interactions.
2. **Axios:** Sends HTTP requests from the frontend to the backend.
3. **Node.js:** Provides the server-side runtime environment.
4. **Express.js:** Handles API requests and application logic.
5. **Mongoose:** Connects the backend with MongoDB and manages database operations.
6. **MongoDB:** Stores event and booking information.

### Application Flow

```text
User
  |
  v
React Frontend
  |
  v
Axios HTTP Requests
  |
  v
Express.js API Routes
  |
  v
Controllers
  |
  v
Mongoose Models
  |
  v
MongoDB Database
```

## 7. API Endpoints

### Event APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events` | Get all events |
| GET | `/api/events/:id` | Get event by ID |
| POST | `/api/events` | Create an event |
| PUT | `/api/events/:id` | Update an event |
| DELETE | `/api/events/:id` | Delete an event |

### Booking APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings` | Get all bookings |

## 8. Screenshots

Add screenshots of your actual running application below.

### Home Page

![Home Page](screenshots/home.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Browse Events

![Browse Events](screenshots/events.png)

### Create Event

![Create Event](screenshots/create-event.png)

### Event Details and Booking

![Event Details](screenshots/event-details.png)

### Bookings

![Bookings](screenshots/bookings.png)

## 9. Code0 Development Activities

Document 3–5 actual development activities completed with Code0 assistance.

For each activity, explain the task, Code0 assistance, your independent verification, and the outcome.

### Activity 1: [Actual task performed]

- **Task:** [Describe the feature or issue.]
- **Code0 assistance:** [Explain the suggestion or code assistance received.]
- **Independent verification:** [Explain how you reviewed, tested, or corrected the code.]
- **Outcome:** [Describe the final result.]

### Activity 2: [Actual task performed]

- **Task:** [Describe the feature or issue.]
- **Code0 assistance:** [Explain the suggestion or code assistance received.]
- **Independent verification:** [Explain how you tested the result.]
- **Outcome:** [Describe the final result.]

### Activity 3: [Actual task performed]

- **Task:** [Describe the feature or issue.]
- **Code0 assistance:** [Explain the suggestion or code assistance received.]
- **Independent verification:** [Explain how you tested the result.]
- **Outcome:** [Describe the final result.]

## 10. Future Enhancements

- User authentication and authorization.
- Online payment integration.
- Email booking confirmations.
- Event reminders and notifications.
- User profile management.

## 11. GitHub Repository

Project Source Code:

https://github.com/Pravallika-09/EventEase

## 12. Developer

Developed by **Pravallika Yalavarthi**

MERN Stack Event Management System Project.
