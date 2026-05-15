# Job Chaser

## Screenshots

### Landing Page

![Landing page](./assets/landing-page.png)

### Register Page

![Register page](./assets/register-page.png)

### Dashboard

![Dashboard page](./assets/dashboard.png)

### Dark Mode Dashboard

![Dark dashboard page](./assets/dashboard-dark.png)

### Jobs Page

![Jobs page](./assets/job-listing.png)

### Saved Jobs

![Saved jobs page](./assets/saved-jobs.png)

---

A full-stack job listings application built with React, TypeScript, Node.js, and Express.

Users can browse job listings from an external API, create accounts, authenticate securely using JWT + refresh tokens, and save jobs for later.

---

## Features

- Browse job listings
- View single job details
- User authentication
- JWT + refresh token authentication
- Protected routes
- Save jobs functionality
- Dashboard page
- External jobs API integration
- Responsive landing page

---

## Tech Stack

### Frontend

- React
- TypeScript
- React Router
- Zustand
- Vite

### Backend

- Node.js
- Express
- TypeScript
- Drizzle ORM
- PostgreSQL

---

## Project Structure

```bash
client/
server/
```

---

## Installation

### Frontend

```bash
cd client
npm install
npm run dev
```

### Backend

```bash
cd server
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file inside the `server` folder.

```env
DATABASE_URL=your_database_url
JWT_SECRET=your_secret
API_KEY=your_external_api_key
```

---

## Backend Routes

### Auth Routes

```http
GET    /auth/me
POST   /auth/register
POST   /auth/login
POST   /auth/logout
POST   /auth/refresh
```

### External Jobs API Routes

```http
GET    /jobs-api
GET    /jobs-api/:id
```

### User Saved Jobs Routes

```http
GET   /jobs
POST  /jobs
DELETE /jobs/:id
```

### User Routes

```http
GET    /users
GET    /users/:id
PUT    /users/:id
DELETE /users/:id
```

---

## Frontend Routes

### Public

```bash
/jobs
/jobs/:id
```

### Authentication

```bash
/signup
/signin
```

### Protected

```bash
/myjobs
/dashboard
```

---

## Author

Yousif Maqdasi
