
# ApplyTrack — Job Application Tracker

A full-stack MERN application designed to help users
manage, track and analyze their job and internship
applications through a centralized dashboard.

## Features

- User registration and login
- JWT-based authentication
- Create, read, update and delete applications
- Application status tracking
- Search, filtering and sorting
- Dashboard analytics and visual charts
- User-specific data isolation
- Responsive user interface
- Toast notifications
- Input validation and error handling

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Recharts
- Lucide Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt

## System Architecture

React Frontend
    ↓ Axios / REST API
Express.js Routes
    ↓
Authentication Middleware
    ↓
Controllers
    ↓
Mongoose Models
    ↓
MongoDB Database

## Security

- Password hashing using bcrypt
- JWT-based protected routes
- User-specific application access
- Environment-based secret management
- CORS configuration
- Input validation

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB
- Git

### Backend Setup

    cd backend
    npm install

Create a .env file inside the backend folder:

    PORT=5000
    MONGO_URI=mongodb://localhost:27017/applytrack
    JWT_SECRET=your_secret_key

Start the backend:

    npm run dev

### Frontend Setup

    cd frontend
    npm install

Create a .env file inside the frontend folder:

    VITE_API_URL=http://localhost:5000/api

Start the frontend:

    npm run dev

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get user profile |
| GET | /api/applications | List applications |
| POST | /api/applications | Create application |
| GET | /api/applications/:id | Get application |
| PUT | /api/applications/:id | Update application |
| DELETE | /api/applications/:id | Delete application |

## Learning Outcomes

- MERN stack architecture
- REST API development
- MongoDB schema design
- Authentication and authorization
- React state management
- Frontend and backend integration
- Protected routes and middleware
- Data visualization


## Project Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Login
![Login](screenshots/login.png)

### Registration
![Registration](screenshots/register.png)

### Application Form
![Form](screenshots/form.png)


## AI Development Experience — Code0

During the development of this project, I used Code0
as an AI-assisted development tool to improve
productivity, understand technical concepts, debug
issues, and improve code quality.

I followed a step-by-step development approach,
reviewing and testing the generated suggestions
before integrating them into the application.

### Specific Tasks Assisted by Code0

1. **Project Architecture**
   Planning the MERN project structure and organizing
   frontend and backend components.

2. **Backend API Development**
   Assistance with REST APIs, MongoDB models,
   controllers, and CRUD operations.

3. **Authentication and Security**
   Understanding JWT authentication, password hashing,
   protected routes, and authorization middleware.

4. **Frontend Development**
   Assistance with React components, state management,
   API integration, and dashboard functionality.

5. **Debugging and Code Review**
   Identifying errors, understanding their causes,
   and improving code structure and maintainability.

## Author

Harsh Jain
Computer Engineering Student

Developed as part of a Software Developer Internship
technical assessment.
