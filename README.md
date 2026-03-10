# Quiz Maker - Full Stack Application

A full-stack Online Quiz Maker Web Application with Admin and User roles using React.js, Node.js, Express.js, and MongoDB.

## Features

- **Admin Features:**
  - Create, edit, and delete quizzes
  - Manage quiz questions with multiple options
  - View all quizzes

- **User Features:**
  - Register and login
  - Browse available quizzes
  - Take quizzes
  - View results and scores

## Tech Stack

- **Frontend:** React.js, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens)

## Project Structure

```
quiz-app/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── api.js
    │   ├── App.js
    │   └── index.js
    ├── package.json
    └── public/
```

## Installation & Running

### Prerequisites
- Node.js installed
- MongoDB installed and running

### Backend Setup

```bash
cd quiz-app/backend
npm install
npm start
```

The backend will run on http://localhost:5000

### Frontend Setup

```bash
cd quiz-app/frontend
npm install
npm start
```

The frontend will run on http://localhost:3000

## API Endpoints

### Authentication
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user

### Admin (requires admin role)
- POST /api/admin/createQuiz - Create quiz
- GET /api/admin/quizzes - Get all quizzes
- PUT /api/admin/updateQuiz/:id - Update quiz
- DELETE /api/admin/deleteQuiz/:id - Delete quiz

### Quiz (public)
- GET /api/quizzes - Get all quizzes
- GET /api/quizzes/:id - Get quiz details
- POST /api/quizzes/submit - Submit quiz answers

### Results
- GET /api/results/:userId - Get user results

## Default Roles

- **Admin:** Can create, edit, and delete quizzes
- **User:** Can take quizzes and view results

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/quizapp
JWT_SECRET=your_super_secret_jwt_key
```

## Deployment

- **Frontend:** Netlify
- **Backend:** Render

## License

MIT
