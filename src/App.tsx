import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Register from './pages/Register';
import PhotoUpload from './pages/PhotoUpload';
import Login from './pages/Login';
import CourseJourney from './pages/CourseJourney';
import StepDetails from './pages/StepDetails';
import Dashboard from './pages/Dashboard';
import Tools from './pages/Tools';
import Community from './pages/Community';
import UserProfile from './pages/UserProfile';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import BottomNav from './components/layout/BottomNav';
import { AuthProvider } from './context/AuthContext';

// Component to handle scroll to top on route changes
const ScrollToTop: React.FC = () => {
  const location = useLocation();
  
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  
  return null;
};

function App() {
  // List of paths where we don't want to show the navigation
  const noNavPaths = ['/', '/login', '/register', '/photo-upload', '/admin/login', '/admin/dashboard'];

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/register" element={<Register />} />
            <Route path="/photo-upload" element={<PhotoUpload />} />
            <Route path="/login" element={<Login />} />
            <Route path="/course" element={<CourseJourney />} />
            <Route path="/course/step/:stepId" element={<StepDetails />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/community" element={<Community />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
          <BottomNav excludePaths={noNavPaths} />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;