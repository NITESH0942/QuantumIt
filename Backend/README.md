**QuantumIT Backend API**

Backend server for authentication system using Node.js, Express, MongoDB, and JWT.

## Setup Instructions

1. **Install Dependencies**
   cd Backend
   npm install

2. **Configure Environment Variables**
   - Create a `.env` file in the Backend directory
   - Copy the following and update with your values:
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/quantumit
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

3. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Default connection: `mongodb://localhost:27017/quantumit`

4. **Run the Server**
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start

   The server will run on `http://localhost:5000`

## API Endpoints

### POST `/api/auth/register`
Register a new user.

## Request Body
json
{
  "name": "John Doe",
  "dateOfBirth": "1990-01-15",
  "email": "john@example.com",
  "password": "password123"
}

**Response**
json
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "dateOfBirth": "1990-01-15T00:00:00.000Z",
    "email": "john@example.com"
  }
}
```

### POST `/api/auth/login`
Login with email and password.

**Request Body:**
json
{
  "email": "john@example.com",
  "password": "password123"
}

**Response**
json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "dateOfBirth": "1990-01-15T00:00:00.000Z",
    "email": "john@example.com"
  }
}
```

 Technologies Used

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (jsonwebtoken)
- bcryptjs (password hashing)
- CORS

