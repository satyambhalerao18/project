// import React, { useContext, useEffect } from 'react';
// import { AuthContext } from '../../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const AdminDashboard = () => {
//     const { user, logout } = useContext(AuthContext);
//     const navigate = useNavigate();

//     useEffect(() => {
//         const checkAdminStatus = async () => {
//           try {
//             const token = localStorage.getItem('token');
//             if (!token) {
//               console.log("⚠ No token found, logging out.");
//               logout();
//               navigate('/login');
//               return;
//             }
    
//             // Fetch latest admin status
//             const response = await axios.get('http://localhost:5000/api/auth/check-admin', {
//               headers: { Authorization: `Bearer ${token}` }
//             });
    
//             console.log("🔹 Admin status response:", response.data); // Debugging log
    
//             // If user is no longer admin, log them out
//             if (!response.data.isAdmin) {
//               console.log("⚠ You are no longer an admin. Logging out...");
//               alert("You are no longer an admin. Logging out.");
//               logout();
//               navigate('/login');
//             }
//           } catch (error) {
//             console.error("❌ Error checking admin status:", error);
//             alert("Session expired. Logging out.");
//             logout();
//             navigate('/login');
//           }
//         };
    
//         // Check every minute
//         const interval = setInterval(checkAdminStatus, 60000);
    
//         return () => clearInterval(interval); // Cleanup
//       }, [navigate, logout]);
    

//     return (
//         <div className="admin-dashboard">
//             <h1>Welcome, {user?.name}! (Admin Dashboard)</h1>
//             <div className="admin-options">
//                 <button onClick={() => navigate('/admin/update-about-us')}>Update About Us</button>
//                 <button onClick={() => navigate('/admin/manage-cranes')}>Manage Cranes</button>
//                 <button onClick={() => navigate('/admin/view-reports')}>View Reports</button>
//                 <button onClick={() => navigate('/admin/view-contacted-us')}>View Contacted Us</button>
//                 <button onClick={() => navigate('/admin/user-management')}>User Management</button>
//             </div>
//         </div>
//     );
// };

// export default AdminDashboard;




import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isAdmin, setIsAdmin] = useState(null); // Start as null to prevent immediate logout

    useEffect(() => {
        // Run once on mount

    }, [navigate, logout, isAdmin]); // Only re-run if `isAdmin` changes

    return (
        <div className="admin-dashboard">
            <h1>Welcome, {user?.name}! (Admin Dashboard)</h1>
            <div className="admin-options">
                <button onClick={() => navigate('/admin/update-about-us')}>Update About Us</button>
                <button onClick={() => navigate('/admin/update-crane-management')}>Manage Cranes</button>
                <button onClick={() => navigate('/admin/view-reports')}>View Reports</button>
                <button onClick={() => navigate('/admin/view-contacted-us')}>View Contacted Us</button>
                <button onClick={() => navigate('/admin/user-management')}>User Management</button>
            </div>
        </div>
    );
};


export default AdminDashboard;

