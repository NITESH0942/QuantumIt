** Frontend ***

React.js frontend application for authentication and user management.

Setup

=> Install Dependencies
   cd frontend
   npm install

=> Configure API URL (Optional)
   - Create a `.env` file in the frontend directory if you need to change the API URL:
   REACT_APP_API_URL=http://localhost:5000/api
   - Default is `http://localhost:5000/api`

=> Run the Application
   npm start
   The application will run on `http://localhost:3000`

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

