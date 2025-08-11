# Slack Connect - Full Stack Application

This project is a full-stack application that allows users to connect their Slack workspace, send messages immediately, and schedule messages for future delivery.

## Features

- **Secure Slack OAuth 2.0 Connection**: Connect your Slack workspace securely.
- **Token Management**: Access and refresh tokens are securely stored in MongoDB.
- **Message Sending**: Send messages instantly or schedule them for later.
- **Scheduled Messages Management**: View and cancel scheduled messages.
- **Frontend**: React + TypeScript with Tailwind CSS.
- **Backend**: Node.js + Express + MongoDB.

---

## 1. Setup Instructions

### Prerequisites

Ensure you have installed:
- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [MongoDB](https://www.mongodb.com/try/download/community)
- A [Slack API App](https://api.slack.com/apps) with the required scopes.

---

### Backend Setup

1. **Clone the repository** (or extract the provided backend zip):
   ```bash
   git clone <your_repo_url>
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**: Create a `.env` file in the backend folder:
   ```env
   PORT=8000
   SLACK_CLIENT_ID=275696246854843
   SLACK_CLIENT_SECRET=yyEYhl13pn9wfTolDY4v5HzIIFw
   SLACK_REDIRECT_URI=http://localhost:3000/api/slack/oauth/callback
   MONGO_URI=mongodb+srv://dashbadrinarayan807:<db_password>@cluster0.ec294.mongodb.net/

   
4. **Run the backend**:
   ```bash
   npm run dev
   ```

---

### Frontend Setup

1. **Navigate to the frontend folder**:
   ```bash
   cd ../frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**: Create a `.env` file in the frontend folder:
   ```env
   VITE_API_URL=http://localhost:8000
   ```

4. **Run the frontend**:
   ```bash
   npm run dev
   ```

---

### Slack API Configuration

1. Go to [Slack API Apps](https://api.slack.com/apps) and **Create New App**.
2. Add **Redirect URL**: `http://localhost:3000/api/slack/oauth/callback`
3. Add the following **OAuth Scopes**:
   - `chat:write`
   - `channels:read`
   - `groups:read`
   - `im:read`
   - `mpim:read`
4. Install the app to your workspace and get:
   - **Client ID**
   - **Client Secret**
   Use these in your backend `.env` file.

---

## 2. Architectural Overview

### OAuth 2.0 Flow
The backend implements the Slack OAuth 2.0 authorization code flow.  
When the user clicks "Connect to Slack" in the frontend:
1. They are redirected to Slack's OAuth page.
2. Slack redirects back to `/api/slack/oauth/callback` with an authorization code.
3. The backend exchanges this code for an **access token** and **refresh token**.
4. Tokens are stored securely in MongoDB.

### Token Management
- The backend stores `access_token`, `refresh_token`, and `expiry_date`.
- A refresh logic automatically gets a new access token before expiry.

### Message Scheduling
- Scheduled messages are stored in MongoDB with `scheduledTime`.
- A background worker (cron job) checks every minute and sends due messages.

### Frontend
- React + TypeScript + Tailwind CSS for UI.
- Axios API calls to the backend for OAuth, channel fetching, message sending, and scheduling.

---

## 3. Challenges & Learnings

### Challenges
1. **Slack OAuth Flow Complexity**: Handling token exchange and refresh securely was tricky.
2. **Reliable Scheduling**: Ensuring scheduled messages were sent exactly at the right time required careful cron job setup.
3. **Cross-Origin Requests (CORS)**: Setting up CORS properly for local dev to avoid frontend-backend communication errors.

### Learnings
- Gained deeper understanding of OAuth 2.0, especially refresh token handling.
- Learned to manage background jobs with Node.js and ensure reliability.
- Understood Slack API scopes and permission requirements.

---

