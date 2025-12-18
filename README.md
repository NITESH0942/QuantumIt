# QuantumIT - Authentication System

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or connection string)
- npm or yarn

### Backend Setup

1. Backend directory:
   cd Backend

2. Install dependencies:
   npm install

3. `.env` file:
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/quantumit
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

4. Start MongoDB (if running locally)

5. Run the server:
   npm run dev


   Backend will run on `http://localhost:5000`


   *****tech*****

  Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (jsonwebtoken)
- bcryptjs (password hashing)
- CORS

### Frontend Setup

1.  frontend directory:
   cd frontend


2. Install dependencies:
   npm install

3. Run the application:
   npm start

   Frontend will run on `http://localhost:3000`

******Info Frontend*******

Setup


=> Features

- Login Page: Modern design matching the provided mockup
- Registration Page: User registration with Name, Date of Birth, Email, and Password
- Protected Data Table: User management table accessible only after login
- LocalStorage: User data and JWT token stored in browser localStorage
- Route Protection: Automatic redirect to login if not authenticated

=> Pages

- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Protected data table page (requires authentication)

=> Technologies Used

- React.js
- React Router DOM
- Axios (HTTP client)
- CSS3 (Custom styling)


