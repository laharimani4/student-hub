# StudySync Backend (No Database Version)

This is the Node.js backend for the **StudySync – Academic Resource Discovery Platform**, modified to run entirely **in-memory** without requiring MySQL.

## Architecture Overview
The backend provides a RESTful API built with **Express.js**. For the sake of simplicity, all data (Users, Resources, Reviews) is stored in local array variables inside the `models/` files. **Note:** Data resets every time the server restarts.

## Features
- JWT Authentication (`/api/register`, `/api/login`)
- Search & Filters for Academic Resources
- Uploading capabilities
- Built-in Mock Data

## Execution Instructions

Follow these steps to run the backend locally:

### 1. Install Dependencies
Open a terminal in the `backend/` folder and install the required packages:
```bash
npm install express cors dotenv bcrypt jsonwebtoken
```

### 2. Configure Environment (Optional)
You can modify the `.env` file located in the `backend/` directory if you want to change the port or JWT secret. A default configuration is provided.
```ini
PORT=5000
JWT_SECRET=supersecretstudysynckey2026
```

### 3. Start the Server
Run the following command in your terminal:
```bash
node server.js
```
The server will start at `http://localhost:5000` and you can immediately begin using the `/api/register` and other endpoints from the active frontend.
