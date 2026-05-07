# Backend Practice API

A backend practice project built using Node.js, Express.js, and MongoDB to learn and implement real-world backend development concepts.

This project focuses on building secure and structured REST APIs with authentication, post management, image uploads, reactions, comments, and Excel export functionality.

The main goal of this project is to improve backend development skills by practicing scalable API architecture and backend workflows.

---

# Project Overview

This application contains multiple backend modules commonly used in real-world applications.

The project includes:

- Authentication Middleware
- Protected Routes
- Post Management APIs
- Image Upload System
- Comments System
- Reactions System
- Excel Export APIs
- MongoDB Database Integration
- RESTful API Architecture

---

# Features

## Authentication & Security

- JWT-based Authentication
- Protected APIs using Middleware
- Secure User Verification
- Authorization Handling

---

## Post Management

- Create Posts
- Fetch All Posts
- Delete Posts
- Upload Images for Posts
- Store Uploaded Files in Local Storage

---

## Reactions System

Users can react to posts using a dedicated API.

Features:
- Add Reaction
- Update Reaction
- Store Reactions in Database

---

## Comment System

Users can interact with posts through comments.

Features:
- Add Comment
- Fetch Comments
- Delete Comment

---

## Excel Export System

Implemented Excel export APIs for practicing backend file generation.

Exports:
- Users Excel Report
- Posts Excel Report
- Likes Excel Report
- Empty Excel Template

---

# Tech Stack

| Technology | Usage |
|------------|------|
| Node.js | Backend Runtime |
| Express.js | API Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| Multer | File Upload |
| ExcelJS | Excel Generation |

---

# Folder Structure

```bash
project/
│
├── controller/
│   ├── excelController.js
│   └── postManagementController.js
│
├── middleware/
│   └── auth.js
│
├── routes/
│   ├── excelRoutes.js
│   └── postRoutes.js
│
├── models/
│
├── uploads/
│
├── services/
│
├── utils/
│
├── app.js
├── server.js
├── package.json
└── README.md
```

---

# API Endpoints

# Post Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /post-upload | Upload Post Image |
| POST | /create-post | Create New Post |
| GET | /get-all-post | Fetch All Posts |
| DELETE | /delete-post/:id | Delete Post |
| POST | /reaction | Add Reaction |
| POST | /comment | Add Comment |
| GET | /get-comment/:post_id | Get All Comments |
| DELETE | /delete-comment/:id | Delete Comment |

---

# Excel Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /empty | Download Empty Excel |
| GET | /userDocument | Export Users Excel |
| GET | /postExcelDocument | Export Posts Excel |
| GET | /like-Export | Export Likes Excel |

---

# Middleware Used

## Authentication Middleware

The project uses JWT authentication middleware to protect private APIs.

Protected routes require:
- Valid Token
- Authorized User Access

---

# File Upload System

Implemented using Multer.

Features:
- Upload Images
- Store Files in `/uploads`
- Generate Unique File Names

Example:

```js
const upload = multer({ storage: filestorage });
```

---

# Database

MongoDB is used as the primary database.

The project uses:
- Mongoose Models
- CRUD Operations
- MongoDB Queries

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

---

## Move to Project Folder

```bash
cd backend-practice-api
```

---

## Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the root folder.

```env
PORT=5000
MONGODB_URL=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

# Run Project

## Start Server

```bash
npm start
```

---

## Run in Development Mode

```bash
npm run dev
```

---

# Learning Objectives

This project was created to practice:

- REST API Development
- Backend Architecture
- Middleware Usage
- Authentication Flow
- MongoDB Integration
- File Upload Handling
- Excel Report Generation
- Real-world Backend Logic

---

# Future Improvements

Planned improvements for future versions:

- Pagination
- Search & Filtering
- Role-Based Access Control
- Refresh Tokens
- Cloud File Storage
- API Validation
- Logging System
- Aggregation Pipelines
- Deployment

---

# Author

## Kona Omeshwar Reddy

Backend Developer

Focused on learning and building scalable backend applications using Node.js and MongoDB.

---

# Note

This project is developed for backend practice and learning purposes to improve real-world backend development skills.