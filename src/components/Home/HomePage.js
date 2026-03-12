import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const HomePage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="homepage">
      {/* Moving Crane Animation */}
      <div className="moving-crane"></div>

      {/* Header Section */}
      <header className="header" data-aos="fade-down">
        <h1>Welcome to Crane Management Services</h1>
        <p>Efficient and reliable crane rental and management solutions for your projects.</p>
        <Link to="/login" className="btn" data-aos="zoom-in">Get Started</Link>
      </header>
      <hr className='after-header'/>

      {/* About Us Section */}
      <section className="about-us-home" data-aos="fade-up">
        <h2>About Us</h2>
        <p>We are a leading provider of crane rental, management, and maintenance services. With years of experience in the industry, we ensure safe and efficient lifting solutions tailored to your project needs. Our dedicated team is committed to delivering reliable equipment and professional support.</p>
        <Link to="/about" className="btn">Learn More</Link>
      </section>
      <hr className='after-header'/>

      {/* Services Section */}
      <h2 className="subtitle" data-aos="fade-up">Our Services</h2>
      <section className="services">
        <Link to="/crane-rental" className="service-card" data-aos="fade-right">
          <img src="/images/crane1.jpg" alt="Crane Rental" />
          <h3>Crane Rental</h3>
          <p>Wide range of cranes available for short-term and long-term rental.</p>
        </Link>

        <Link to="/crane-management" className="service-card" data-aos="fade-up">
          <img src="/images/crene2.jpg" alt="Crane Management" />
          <h3>Crane Management</h3>
          <p>Efficient crane management to streamline your operations.</p>
        </Link>

        <Link to="/maintenance-services" className="service-card" data-aos="fade-left">
          <img src="/images/crene3.jpg" alt="Maintenance Services" />
          <h3>Maintenance Services</h3>
          <p>Professional crane maintenance services ensuring safety and reliability.</p>
        </Link>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials" data-aos="fade-up">
        <h2>What Our Clients Say</h2>
        <div className="testimonial-card" data-aos="fade-up">
          <p>"Crane Management Services has been a reliable partner for our construction projects. Their cranes are well-maintained, and their operators are highly skilled. Highly recommended!"</p>
          <h4>– John Doe, Project Manager</h4>
        </div>
        <div className="testimonial-card" data-aos="fade-up">
          <p>"The team provided excellent crane management and maintenance services, ensuring our operations ran smoothly. Great service!"</p>
          <h4>– Sarah Johnson, Site Engineer</h4>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" data-aos="fade-up">
        <h2>Get in Touch</h2>
        <p>Have a question or need assistance? Contact our team for reliable crane rental, management, or maintenance services.</p>
        <Link to="/contact" className="btn">Contact Us</Link>
      </section>
    </div>
  );
};

export default HomePage;
