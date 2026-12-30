# CodeJudge – Online Coding Practice Platform

CodeJudge is a full-stack web application designed to help developers practice programming, improve problem-solving skills, and track their coding progress through an interactive coding environment.

The platform allows users to explore programming challenges, write and execute JavaScript solutions, evaluate their code against test cases, and monitor their performance through personalized profiles and leaderboards.

## Features

- **User Authentication:** Secure registration and login using JWT authentication.
- **Problem Library:** Browse coding problems with different difficulty levels.
- **Interactive Code Editor:** Write and edit JavaScript solutions using Monaco Editor.
- **Code Execution:** Run solutions against sample test cases.
- **Custom Input:** Test solutions using user-defined input.
- **Submission Evaluation:** Submit solutions and view their evaluation results.
- **Submission History:** Track previous coding attempts and submission status.
- **User Profile:** View coding activity and personal statistics.
- **Activity Calendar:** Visualize coding consistency through a contribution-style calendar.
- **Leaderboard:** Compare coding performance with other users.

## Tech Stack

### Frontend
- React.js
- JavaScript
- CSS
- Monaco Editor
- React Router

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcrypt

### Database
- MongoDB
- Mongoose

## Project Structure

```text
CodeJudge/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── controllers/
│   └── server.js
│
├── codejudge/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── App.js
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd CodeJudge
```

### 2. Install frontend dependencies

```bash
cd codejudge
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/codejudge
JWT_SECRET=your_jwt_secret
```

Use the exact environment variable names expected by your backend. Never commit actual credentials.

### 5. Start the backend

```bash
cd backend
npm run dev
```

### 6. Start the frontend

```bash
cd codejudge
npm start
```

Open the local URL displayed in your terminal.

## Application Modules

| Module | Description |
|---|---|
| Authentication | User registration and login |
| Problems | Browse and select coding challenges |
| Code Editor | Write and execute JavaScript solutions |
| Submissions | View execution and submission results |
| Profile | Track coding activity and statistics |
| Leaderboard | Compare user performance |

## Future Enhancements

- Multi-language code execution.
- Timed coding contests.
- Advanced problem filtering.
- Detailed performance analytics.
- Personalized learning recommendations.

## Project Objective

CodeJudge aims to provide an interactive environment for developers to practice programming, strengthen logical thinking, and build consistent coding habits.

---

**CodeJudge – Think. Code. Conquer.**
