import React from 'react';

const CraneRentalPage = () => {
  return (
    <div className="crane-rental-page">
      {/* Crane Rental Overview */}
      <h1>Crane Rental Services</h1>
      <img src="/images/crane1.jpg" alt="Crane Rental" />
      <p>
        We offer a wide range of cranes for both short-term and long-term rentals. Our cranes are well-maintained and come with experienced operators to ensure smooth and efficient operations on-site. 
        Whether it's for construction, industrial projects, or heavy lifting, we have the perfect crane for your needs.
      </p>

      {/* Why Choose Us Section */}
      <h3>Why Choose Our Crane Rental Services?</h3>
      <ul>
        <li>Reliable and safe equipment</li>
        <li>Flexible rental periods</li>
        <li>Affordable pricing</li>
        <li>Experienced and certified operators</li>
        <li>24/7 customer support</li>
        <li>On-site maintenance services</li>
      </ul>

      {/* Crane Types Section */}
      <h3>Types of Cranes Available</h3>
      <p>We provide a variety of cranes suited for different types of projects:</p>
      <ul>
        <li><strong>Mobile Cranes:</strong> Best for short-term lifting tasks and quick setups.</li>
        <li><strong>Tower Cranes:</strong> Ideal for tall building construction projects.</li>
        <li><strong>Rough Terrain Cranes:</strong> Designed for off-road and rugged construction sites.</li>
        <li><strong>All-Terrain Cranes:</strong> Versatile cranes suitable for both on-road and off-road operations.</li>
        <li><strong>Telescopic Cranes:</strong> Equipped with extendable arms for flexibility in height and reach.</li>
      </ul>

      {/* Rental Process Section */}
      <h3>Our Simple Rental Process</h3>
      <p>Renting a crane with us is easy and hassle-free. Follow these simple steps:</p>
      <ol>
        <li><strong>Consultation:</strong> Discuss your project requirements with our experts.</li>
        <li><strong>Quotation:</strong> Receive a transparent and competitive price estimate.</li>
        <li><strong>Agreement:</strong> Sign a rental agreement with flexible terms.</li>
        <li><strong>Delivery & Operation:</strong> Our team will deliver the crane to your site and provide operational support.</li>
        <li><strong>Completion:</strong> After your project is done, we handle the pickup and return.</li>
      </ol>

      {/* Safety Section */}
      <h3>Safety First</h3>
      <p>
        Safety is our top priority. All our cranes are inspected regularly and operated by certified professionals.
        We comply with industry standards and regulations to ensure the safety of your crew and property.
      </p>
      <img src="/images/crane-safety.png" alt="Crane Safety" className="crane-safety-image" />

      {/* Contact Section */}
      <h3>Get in Touch</h3>
      <p>
        Ready to rent a crane for your next project? Contact us today for a free consultation and quote.  
        Our team is always available to answer your questions and provide the best crane rental experience.
      </p>
      <button onClick={() => window.location.href = '/contact'}>Contact Us for Crane Rental</button>
    </div>
  );
};

export default CraneRentalPage;
