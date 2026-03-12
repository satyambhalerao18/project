import React, { useEffect, useState } from 'react';
import axios from 'axios';


const AboutUsUpdate = () => {
  const [aboutUsData, setAboutUsData] = useState({
    heading1: '',
    content1: '',
    heading2: '',
    content2: '',
    heading3: '',
    content3: ''
  });

  useEffect(() => {
    const fetchAboutUsData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/aboutus');
        setAboutUsData(response.data);
      } catch (error) {
        console.error('Error fetching About Us data:', error);
      }
    };
    fetchAboutUsData();
  }, []);

  const handleChange = (e) => {
    setAboutUsData({ ...aboutUsData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put('http://localhost:5000/api/aboutus/update', aboutUsData);
      alert('About Us updated successfully!');
    } catch (error) {
      console.error('Error updating About Us data:', error);
      alert('Failed to update About Us!');
    }
  };

  return (
    <div className="about-us-update-container">
      <h2>Update About Us</h2>
      <form onSubmit={handleSubmit} className="about-us-update-form">
        {/* Section 1 */}
        <label>Heading 1</label>
        <input
          type="text"
          name="heading1"
          value={aboutUsData.heading1}
          onChange={handleChange}
        />
        <label>Content 1</label>
        <textarea
          name="content1"
          value={aboutUsData.content1}
          onChange={handleChange}
        />

        {/* Section 2 */}
        <label>Heading 2</label>
        <input
          type="text"
          name="heading2"
          value={aboutUsData.heading2}
          onChange={handleChange}
        />
        <label>Content 2</label>
        <textarea
          name="content2"
          value={aboutUsData.content2}
          onChange={handleChange}
        />

        {/* Section 3 */}
        <label>Heading 3</label>
        <input
          type="text"
          name="heading3"
          value={aboutUsData.heading3}
          onChange={handleChange}
        />
        <label>Content 3</label>
        <textarea
          name="content3"
          value={aboutUsData.content3}
          onChange={handleChange}
        />

        <button type="submit">Update About Us</button>
      </form>
    </div>
  );
};

export default AboutUsUpdate;
