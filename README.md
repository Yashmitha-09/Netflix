# Movie Search Application

A modern, responsive React application for searching and exploring movies using the OMDB API. Features include user authentication, movie search functionality, and detailed movie information display.

## 🚀 Features

- **User Authentication**: Sign up and login with form validation
- **Protected Routes**: Dashboard and movie details are protected by authentication
- **Movie Search**: Search movies by title using OMDB API
- **Movie Details**: View detailed information about any movie
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, professional interface with Tailwind CSS
- **Loading States**: Smooth loading animations and error handling
- **Local Storage**: Mock authentication with session persistence

## 🛠 Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **API Calls**: Axios
- **Form Handling**: React Hook Form with Yup validation
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Authentication**: Context API with Local Storage

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- Node.js (version 16 or higher)
- npm (version 8 or higher) or yarn

## 🛠 Installation

1. **Clone the repository** (if using Git) or navigate to the project directory:
   ```bash
   cd movie-search-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   or if you prefer yarn:
   ```bash
   yarn install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   or with yarn:
   ```bash
   yarn dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
│   ├── LoginPage.tsx   # User login page
│   ├── SignUpPage.tsx  # User registration page
│   ├── DashboardPage.tsx # Main movie search dashboard
│   └── MovieDetailsPage.tsx # Individual movie details
├── services/           # API services
│   └── omdbService.ts  # OMDB API integration
├── context/            # React contexts
│   └── AuthContext.tsx # Authentication context
├── routes/             # Route protection
│   └── ProtectedRoute.tsx
├── hooks/              # Custom hooks
├── types/              # TypeScript type definitions
│   ├── auth.ts         # Authentication types
│   └── movie.ts        # Movie-related types
├── assets/             # Static assets
├── App.tsx             # Main App component
├── main.tsx            # Application entry point
└── index.css           # Global styles with Tailwind
```

## 🔐 Authentication

The application uses mock authentication with Local Storage:

- **Sign Up**: Create a new account with email validation
- **Login**: Access your account with email and password
- **Session Persistence**: Users stay logged in across browser sessions
- **Protected Routes**: Dashboard and movie details require authentication

## 🎬 OMDB API Integration

The application integrates with the OMDB API for movie data:

- **API Key**: `33f1383` (included in environment variables)
- **Search Endpoint**: Search movies by title
- **Details Endpoint**: Get comprehensive movie information
- **Error Handling**: Graceful handling of API errors and no results

## 🎨 UI Features

- **Modern Design**: Clean, professional interface
- **Responsive Layout**: Adapts to all screen sizes
- **Smooth Animations**: Hover effects and transitions
- **Loading States**: Visual feedback during data fetching
- **Error Messages**: Clear error communication
- **Form Validation**: Real-time validation feedback

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Environment Variables

The application uses the following environment variables (defined in `.env`):

```
VITE_OMDB_API_KEY=33f1383
VITE_OMDB_BASE_URL=https://www.omdbapi.com
```

## 📱 Usage

1. **Create an Account**: Click "Sign up" and register with your email and password
2. **Login**: Use your credentials to access the dashboard
3. **Search Movies**: Enter movie titles in the search bar
4. **View Details**: Click on any movie to see detailed information
5. **Logout**: Click the logout button to end your session

## 🎯 Key Features Explained

### Authentication System
- Industry-standard form validation
- Password strength requirements
- Session management with Local Storage
- Protected route implementation

### Movie Search
- Real-time search functionality
- Grid layout for movie results
- Poster images and basic information
- Loading and error states

### Movie Details
- Comprehensive movie information
- IMDb ratings and metadata
- Responsive layout for all devices
- External links to IMDb

## 🤝 Contributing

This is a demonstration project showcasing modern React development practices. Feel free to extend it with additional features!

## 📄 License

This project is for educational purposes. Please ensure you have the right to use the OMDB API in your applications.

## 🆘 Troubleshooting

### Common Issues

1. **Dependencies not found**: Make sure to run `npm install`
2. **Port already in use**: The app defaults to port 3000. You can change this in `vite.config.ts`
3. **API errors**: Verify your internet connection and OMDB API availability
4. **TypeScript errors**: Ensure all dependencies are properly installed

### Getting Help

If you encounter issues:

1. Check that Node.js and npm are properly installed
2. Verify all dependencies are installed (`npm install`)
3. Check the browser console for detailed error messages
4. Ensure the development server is running on the correct port

---

**Built with ❤️ using React, TypeScript, and modern web development practices**
