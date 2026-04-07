# Online Complaint Management System - Setup & Guide

This guide will help you get the application up and running on your local machine.

## Prerequisites
- Node.js (v16+)
- MongoDB Atlas Account (Free tier works perfectly)
- A code editor like VS Code

---

## 1. MongoDB Atlas Setup
1.  Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2.  Create a new Database Cluster (Shared Tier is free).
3.  Go to **Database Access** and create a new user with `Read and Write to any database` privileges.
4.  Go to **Network Access** and select `Add IP Address` -> `Allow Access from Anywhere` (for development).
5.  Go to **Database** -> **Connect** -> **Connect your application**.
6.  Copy the connection string (SRV) and replace `<username>`, `<password>`, and `<dbname>` with your actual credentials.

## 2. Backend Configuration
1.  Navigate to the `backend/` directory.
2.  Open the `.env` file.
3.  Paste your MongoDB connection string into `MONGO_URI`.
4.  (Optional) Change the `JWT_SECRET` to a unique string.
5.  Run the following commands:
    ```bash
    npm install
    npm run dev
    ```
    The backend should now be running on `http://localhost:5000`.

## 3. Frontend Configuration
1.  Navigate to the `frontend/` directory.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    The frontend should now be running on `http://localhost:3000`.

---

## 4. Application Roles & Workflow

### Role: Citizen
- **Register/Login**: Create a citizen account.
- **File Complaint**: Submit a grievance with a category, priority, and an optional image.
- **Track Status**: View all filed complaints and their current resolution status.

### Role: Admin
- **Manage Cases**: View all complaints filed by all citizens.
- **Update Workflow**: Change status from `Pending` to `In Progress`, `Resolved`, or `Closed`.
- **Provide Feedback**: Add admin comments to explain the resolution.

## 5. API Testing (Postman)

### Auth Endpoints
- **POST** `/api/auth/register` (Body: JSON w/ name, email, password, role)
- **POST** `/api/auth/login` (Body: JSON w/ email, password)

### Complaint Endpoints
- **GET** `/api/complaints` (Header: Authorization: Bearer <TOKEN>)
- **POST** `/api/complaints` (Body: form-data w/ title, description, department, priority, evidence [file])
- **PUT** `/api/complaints/:id/status` (Body: JSON w/ status, adminComment)

---

## 6. Project Structure
```text
├── backend/
│   ├── controllers/      # Route logic
│   ├── middleware/       # Auth & Role checks
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API endpoints
│   ├── uploads/          # Stored evidence logs
│   └── server.js         # Entry point
└── frontend/
    ├── src/
    │   ├── context/      # Auth state
    │   ├── pages/        # Dashboard & Auth views
    │   ├── components/   # UI elements
    │   └── services/     # API/Axios config
    └── index.html
```
