import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: '', email: '', role: '' });

  // Fetch user data by ID
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/users/${id}`);
        setUser(response.data);
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    };
    fetchUser();
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  // Update user data
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        console.log("Submitting Data:", user); // Debugging what is being sent

        const response = await axios.put(`http://localhost:5000/api/users/${id}`, {
            id, // 🔥 Add ID to the request body
            name: user.name,
            email: user.email,
            role: user.role
        });

        console.log("Response:", response); // Log the full response

        if (response.status === 200) {
            alert(response.data.message);
            navigate('/admin/user-management'); // Redirect after success
        } else {
            alert("Unexpected response from server.");
        }
    } catch (error) {
        console.error("Error updating user:", error.response?.data || error.message);
        alert("Failed to update user.");
    }
};


  // Cancel and return to User Management
  const handleCancel = () => {
    navigate('/admin/user-management');
  };

  return (
    <div className="edit-user-form">
      <h2>Edit User</h2>
      <form onSubmit={handleSubmit}>
        <label>ID:</label>
        <input type="text" value={id} disabled />

        <label>Name:</label>
        <input type="text" name="name" value={user.name} onChange={handleChange} required />

        <label>Email:</label>
        <input type="email" name="email" value={user.email} onChange={handleChange} required />

        <label>Role:</label>
        <select name="role" value={user.role} onChange={handleChange} required>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>

        <div className="form-buttons">
          <button type="submit">Update User</button>
          <button type="button" onClick={handleCancel} className="cancel-btn">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default EditUser;
