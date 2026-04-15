# AI Habit Coach

## Overview
AI Habit Coach is a simple full-stack web application that allows users to add daily habits and receive AI-style feedback and categorization. The app analyzes habits and returns structured suggestions for improvement, motivation, and habit grouping (Health, Productivity, Wellness).

## Features
- Add and display habits
- Send habits to backend API
- AI-style habit analysis and feedback
- Categorization of habits
- Fully deployed using Vercel

## Tech Stack
- React (Frontend)
- Node.js Serverless Function (Backend API)
- Vite (Build tool)
- Vercel (Deployment)

## How It Works
1. User adds habits in the input field
2. Clicks "Get AI Feedback"
3. Frontend sends habits to `/api/ai`
4. Backend processes data and returns structured feedback
5. Result is displayed on screen

## API Used
This project uses a custom serverless API endpoint:
- `/api/ai` (Vercel serverless function)

The API processes the habits and returns categorized feedback.

## How to Run Locally
```bash
npm install
npm run dev