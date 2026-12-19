
# TaskFlow – MERN Task Management Application

TaskFlow is a full-stack task management application built using the MERN stack. It helps users organize their daily activities by creating, updating, tracking, and managing tasks through a simple dashboard.

## Live Demo

[View TaskFlow Live](https://taskflow-client-neon.vercel.app/)👈


## AI-Assisted Development – Code0

Code0 was used as an AI-assisted development tool during the development of TaskFlow.

It helped with codebase understanding, configuration improvements, and backend security enhancements.

The following development activities were completed using Code0:

1. **Application Architecture Review:** Reviewed the MERN application architecture, authentication flow, validation, and potential security improvements.

2. **Frontend API Configuration:** Updated the Axios configuration to use environment variables for the backend API URL while preserving JWT authentication.

3. **Backend Security Improvements:** Implemented security headers using Helmet, restricted CORS, configured request body limits, added authentication rate limiting, and introduced JWT secret startup validation.

All proposed changes were reviewed and independently tested before being committed.

For detailed prompts, Code0 contributions, verification steps, and outcomes, see 👉[CODE0_USAGE.md](CODE0_USAGE.md).👈

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected routes and API endpoints.
- User-specific task access.

### Task Management
- Create, view, update, and delete tasks.
- Add task descriptions and due dates.
- Set priorities: Low, Medium, and High.
- Track status: Todo, In Progress, and Completed.
- Confirmation before marking a task as completed.

### Dashboard
- View task statistics.
- Search tasks by title.
- Filter tasks by status and priority.
- Identify overdue and upcoming tasks.
- Visually distinguish completed tasks.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios, REST API |
| Icons | Lucide React |
| Validation | Express Validator |
| Tools | Git, GitHub, VS Code |

## Project Structure

```text
TaskFlow/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/KarthikShivanadhuni/TaskFlow.git
cd TaskFlow
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Replace the placeholder values with your actual credentials. Never commit your `.env` file.

### 3. Start the backend

```bash
npm run dev
```

Backend URL: `http://localhost:5001`

### 4. Install and start frontend

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## API Endpoints

All task endpoints require JWT authentication using a Bearer token.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login a user |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get logged-in user's tasks |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API availability |

## Security and Validation

- Passwords are hashed before storage.
- JWT protects task-related API endpoints.
- Users can access and modify only their own tasks.
- Input validation is implemented using Express Validator.
- Invalid task IDs and unauthorized requests are handled.
- Environment variables store sensitive configuration.

## Testing

The application was manually tested for:

- User registration and login.
- Duplicate email handling.
- Invalid input validation.
- Protected API access.
- Task creation, retrieval, updating, and deletion.
- Invalid task IDs.
- User-specific task access restrictions.
- Frontend search and filtering.
- Dashboard functionality and data persistence.

## Future Improvements

- Task reminders and notifications.
- Task categories and labels.
- Calendar-based task management.
- Production deployment.


## Application Screenshots

### Login Page
![TaskFlow Login](screenshot/login.png)

### Registration Page
![TaskFlow Registration](screenshot/register.png)

### Dashboard
![TaskFlow Dashboard](screenshot/dashboard.png)




## Application Architecture

TaskFlow follows a client-server architecture:

```text
React.js + Vite (Frontend)
        |
        | Axios / REST API requests
        v
Node.js + Express.js (Backend)
        |
        | Authentication, Middleware,
        | Validation and Controllers
        v
Mongoose (ODM)
        |
        v
MongoDB Atlas (Database)


## Known Limitations

- The application is currently configured for local development and has not been deployed to a public hosting platform.
- Automated backend test coverage has not yet been added. Major workflows and API endpoints were tested manually using the frontend, Postman, and curl.
- JWT tokens are stored in browser localStorage. A production version could use secure, HTTP-only cookies with appropriate CSRF protection.
- Authentication rate limiting currently uses an in-memory store. A shared store would be needed if the backend were deployed across multiple instances.

## Author

**Karthik Shivanadhuni**

GitHub: [KarthikShivanadhuni](https://github.com/KarthikShivanadhuni)

---

Developed as part of a full-stack development assessment.
