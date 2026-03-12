import React, { useEffect, useState } from 'react';
import axios from 'axios';


const AboutUs = () => {
  const [aboutUsData, setAboutUsData] = useState(null);

  useEffect(() => {
    const fetchAboutUsData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/aboutus');
        setAboutUsData(response.data); // Setting the fetched data
      } catch (error) {
        console.error('Error fetching About Us data:', error);
      }
    };
    fetchAboutUsData();
  }, []);

  if (!aboutUsData) {
    return <div>Loading...</div>; // Loading message if data is not yet available
  }

  return (
    
    <div className="about-us">
      <h1>About Us</h1>
      <div className="about-us-content">
        <div className="about-us-section">
          <h2>{aboutUsData.heading1}</h2>
          <p>{aboutUsData.content1}</p>
        </div>
        <div className="about-us-section">
          <h2>{aboutUsData.heading2}</h2>
          <p>{aboutUsData.content2}</p>
        </div>
        <div className="about-us-section">
          <h2>{aboutUsData.heading3}</h2>
          <p>{aboutUsData.content3}</p>
        </div>
        <div className="get-in-touch">
            <p>If you have any questions, feel free to reach out to us!</p>
            <a href="mailto:info@example.com" className="btn-get-in-touch">Get in Touch</a>
          </div>
      </div>
    </div>
  );
};

export default AboutUs;
