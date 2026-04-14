# Skill2Future - AI Career Path Recommender

A beginner-friendly full-stack application that provides intuitive career recommendations based on user skills, interests, and experience level.

## Prerequisites
- Node.js (v14 or higher is recommended)

## Running Locally

### 1. Start the Backend API
You will need to open a terminal to start the backend Node server.

```bash
cd backend
# Starts the server on port 5000
node server.js 
```

### 2. Start the Frontend
Open a **separate** terminal window and run the Vite React frontend.

```bash
cd frontend
# Starts the frontend on port 5173
npm run dev
```

Navigate to `http://localhost:5173` in your browser to interact with the application.

## App Features
- **Node.js + Express Backend**: Provides a simple `/recommend-career` endpoint implementing a lightweight, rule-based recommendation schema.
- **Pre-configured Edge Cases**: Supports varying configurations (Skills, Interests: AI, Data, Web Dev, Business, Design, Level: Beginner, Intermediate, Advanced).
- **Vite React Frontend**: Modern Single Page Application (SPA).
- **Premium Glassmorphism Aesthetics**: Modern dark mode color palettes, dynamic hover effects, and CSS keyframe animations designed purely with Vanilla CSS.
