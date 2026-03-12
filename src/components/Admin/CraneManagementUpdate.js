import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CraneManagementUpdate = () => {
  const [craneData, setCraneData] = useState([]);
  const [newCrane, setNewCrane] = useState({ name: '', capacity: '', location: '', image: '' });
  const [loading, setLoading] = useState(true);

  // Fetch cranes
  useEffect(() => {
    const fetchCranes = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/cranes');
        setCraneData(response.data.data || []);
      } catch (error) {
        console.error('Error fetching cranes:', error.response?.data || error.message);
        alert('Failed to fetch cranes! Check backend server.');
      } finally {
        setLoading(false);
      }
    };
    fetchCranes();
  }, []);

  // Handle input change for existing cranes
  const handleChange = (e, id) => {
    const { name, value } = e.target;
    setCraneData(prev =>
      prev.map(crane =>
        crane.id === id ? { ...crane, [name]: name === 'capacity' ? Number(value) : value } : crane
      )
    );
  };

  // Update crane
  const handleUpdate = async (id) => {
    const crane = craneData.find(c => c.id === id);

    try {
      const response = await axios.put(`http://localhost:5000/api/cranes/${id}`, crane);
      alert(response.data.message);
    } catch (error) {
      console.error('Error updating crane:', error.response?.data || error.message);
      alert('Failed to update crane!');
    }
  };

  // Add new crane (with JWT token)
  const handleAdd = async (e) => {
    e.preventDefault();

    if (!newCrane.name || !newCrane.capacity || !newCrane.location || !newCrane.image) {
      return alert('Please fill all fields including IMAGE!');
    }

    const formData = new FormData();
    formData.append("name", newCrane.name);
    formData.append("capacity", newCrane.capacity);
    formData.append("location", newCrane.location);
    formData.append("image", newCrane.image);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return alert("You must be logged in as admin to add a crane!");
      }
      // JWT token

      const response = await axios.post("http://localhost:5000/api/cranes", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`
        }
      });

      console.log("Add crane response:", response.data);
      alert(response.data.message);

      setNewCrane({ name: "", capacity: "", location: "", image: null });

      // Refresh crane list
      const refreshed = await axios.get("http://localhost:5000/api/cranes");
      setCraneData(refreshed.data.data || []);

    } catch (error) {
      console.error('Error adding crane:', error.response?.data || error.message);
      alert('Failed to add crane!');
    }
  };


  if (loading) return <div>Loading cranes...</div>;

  return (
    <div className="crane-management-update-container">
      <h2>Update Crane Management</h2>

      {/* EXISTING CRANES LIST */}
      {craneData.map(crane => (
        <form key={crane.id} className="crane-update-form">

          <label>Crane Name</label>
          <input
            type="text"
            name="name"
            value={crane.name}
            onChange={e => handleChange(e, crane.id)}
          />

          <label>Capacity (tons)</label>
          <input
            type="number"
            name="capacity"
            value={crane.capacity}
            onChange={e => handleChange(e, crane.id)}
          />

          <label>Location</label>
          <input
            type="text"
            name="location"
            value={crane.location}
            onChange={e => handleChange(e, crane.id)}
          />

          <label>Crane Image URL</label>
          <input
            type="text"
            name="image"
            value={crane.image}
            onChange={e => handleChange(e, crane.id)}
          />

          {crane.image && (
            <img
              src={crane.image}
              alt="Preview"
              style={{ width: "180px", height: "130px", marginTop: "10px", objectFit: "cover" }}
            />
          )}

          <button type="button" onClick={() => handleUpdate(crane.id)}>
            Update Crane
          </button>
        </form>
      ))}

      <hr />

      {/* ADD NEW CRANE */}
      <h3>Add New Crane</h3>
      <form onSubmit={handleAdd} className="add-crane-form">

        <label>Crane Name</label>
        <input
          type="text"
          name="name"
          value={newCrane.name}
          onChange={e => setNewCrane({ ...newCrane, [e.target.name]: e.target.value })}
          required
        />

        <label>Capacity (tons)</label>
        <input
          type="number"
          name="capacity"
          value={newCrane.capacity}
          onChange={e => setNewCrane({ ...newCrane, [e.target.name]: e.target.value })}
          required
        />

        <label>Location</label>
        <input
          type="text"
          name="location"
          value={newCrane.location}
          onChange={e => setNewCrane({ ...newCrane, [e.target.name]: e.target.value })}
          required
        />

        <label>Crane Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            console.log("Selected file:", e.target.files[0]); // check browser console
            setNewCrane({ ...newCrane, image: e.target.files[0] });
          }}
        />
        {newCrane.image && <p>Selected file: {newCrane.image.name}</p>}


        <button type="submit">Add Crane</button>
      </form>
    </div>
  );
};

export default CraneManagementUpdate;
