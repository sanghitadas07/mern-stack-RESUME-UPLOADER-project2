# Resume Uploader

A full-stack application for uploading and managing resumes with user authentication.

## Features

- User registration and login with JWT authentication
- Secure password hashing with bcrypt
- Resume upload (PDF only, max 5MB)
- User dashboard to view uploaded resumes
- Admin panel for managing all resumes
- Modern React frontend with responsive design

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
npm run install-all
```

### 2. Environment Setup

Create a `.env` file in the `backend` directory with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/resume-uploader
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 3. Start MongoDB

Make sure MongoDB is running on your system. If using MongoDB locally:

```bash
mongod
```

### 4. Run the Application

#### Development (both frontend and backend):
```bash
npm run dev
```

#### Or run separately:

Backend only:
```bash
npm run server
```

Frontend only:
```bash
npm run client
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user

### Resumes
- `POST /api/resumes/upload` - Upload a resume (requires authentication)
- `GET /api/resumes` - Get user's resumes (requires authentication)

## File Structure

```
resume-uploader/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.js
│   └── package.json
└── package.json
```

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- File type validation (PDF only)
- File size limits (5MB)
- CORS enabled for frontend communication

## Troubleshooting

1. **MongoDB Connection Error**: Ensure MongoDB is running and the connection string is correct
2. **Port Already in Use**: Change the PORT in the .env file
3. **File Upload Issues**: Check that the uploads directory exists and has proper permissions
4. **CORS Errors**: The backend has CORS enabled, but ensure the frontend is running on the correct port

## Technologies Used

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React.js, React Router
- **Authentication**: JWT, bcrypt
- **File Upload**: Multer
- **Styling**: CSS 