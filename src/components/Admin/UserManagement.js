import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    // Fetch users from API
    const fetchUsers = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/users');
            const data = await response.json();
            if (response.ok) {
                setUsers(data);
            } else {
                alert('Error fetching users');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Edit user function
    const handleEdit = (userId) => {
        navigate(`/admin/edit-user/${userId}`);
    };

    // Delete user function
    const handleDelete = async (userId) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                const response = await fetch(`http://localhost:5000/api/users/${userId}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    alert('User deleted successfully');
                    setUsers(users.filter((user) => user.id !== userId));
                } else {
                    alert('Failed to delete user');
                }
            } catch (error) {
                console.error('Error:', error);
            }
        }
    };

    return (
        <div className="user-management">
            <h1>User Management</h1>
            {users.length === 0 ? (
                <p>No users found</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Sr. No.</th>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            <tr key={user.id}>
                                <td>{index + 1}</td>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.role}</td>
                                <td>
                                    <button className="user-management__button user-management__button--edit" onClick={() => handleEdit(user.id)}>Edit</button>
                                    <button className="user-management__button user-management__button--delete" onClick={() => handleDelete(user.id)} >Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default UserManagement;
