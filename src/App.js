import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './components/Home/HomePage';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import AdminDashboard from './components/Admin/AdminDashboard';
import CraneRentalPage from './components/Home/CraneRentalPage';
import CraneManagementPage from './components/Home/CraneManagementPage';
import MaintenanceServicesPage from './components/Home/MaintenanceServicesPage';
import Navbar from './components/Home/Navbar';
import AuthProvider, { AuthContext } from './context/AuthContext';
import AboutUs from './components/Home/AboutUs';
import './App.css';
import AboutUsUpdate from './components/Admin/AboutUsUpdate';
import ContactUs from './components/Home/ContactUs';
import ViewContactedUs from './components/Admin/ViewContactedUs';
import Footer from './components/Home/Footer';
import UserManagement from './components/Admin/UserManagement';
import EditUser from './components/Admin/EditUser';
import CraneManagementUpdate from './components/Admin/CraneManagementUpdate';

// Private Route Component
const PrivateRoute = ({ element, allowedRoles }) => {
  const { user } = React.useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return element;
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/crane-rental" element={<CraneRentalPage />} />
          <Route path="/crane-management" element={<CraneManagementPage />} />
          <Route path="/maintenance-services" element={<MaintenanceServicesPage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/admin/update-crane-management" element={<CraneManagementUpdate />} />

          {/* Protected Routes */}
          <Route 
            path="/admin/update-about-us" 
            element={<PrivateRoute element={<AboutUsUpdate />} allowedRoles={['admin']} />} 
          />
          <Route 
            path="/admin/dashboard" 
            element={<PrivateRoute element={<AdminDashboard />} allowedRoles={['admin']} />} 
          />
          <Route 
            path="/user/dashboard" 
            element={<PrivateRoute element={<HomePage />} allowedRoles={['user', 'admin']} />} 
          />
          <Route 
            path="/admin/view-contacted-us" 
            element={<PrivateRoute element={<ViewContactedUs />} allowedRoles={['admin']} />} 
          />
          <Route 
            path="/admin/user-management" 
            element={<PrivateRoute element={<UserManagement />} allowedRoles={['admin']} />} 
          />
          <Route 
            path="/admin/edit-user/:id" 
            element={<PrivateRoute element={<EditUser />} allowedRoles={['admin']} />} 
          />
          
        </Routes>
        <Footer />
      </Router>
    </AuthProvider>
  );
};

export default App;
