import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CraneManagementPage = () => {
  const [craneData, setCraneData] = useState([]);

  useEffect(() => {
    const fetchCranes = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/cranes');
        setCraneData(response.data.data);
      } catch (error) {
        console.error('Error fetching crane data:', error.response?.data || error.message);
      }
    };
    fetchCranes();
  }, []);

  if (!craneData || craneData.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className="crane-management">
      <h1>Crane Management</h1>
      <div className="crane-list">
        {craneData.map((crane) => (
          <div key={crane.id} className="crane-item">

            {/* ✅ Display Image */}
            {crane.image && (
              <img
                src={crane.image}
                alt={crane.name}
                style={{
                  width: "200px",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "10px"
                }}
              />
            )}

            <h2>{crane.name}</h2>
            <p><strong>Capacity:</strong> {crane.capacity} tons</p>
            <p><strong>Location:</strong> {crane.location}</p>
          </div>
        ))}
      </div>

      <div className="get-in-touch">
        <p>If you have any questions about our crane management, feel free to contact us!</p>
        <a href="mailto:info@example.com" className="btn-get-in-touch">Get in Touch</a>
      </div>
    </div>
  );
};

export default CraneManagementPage;
