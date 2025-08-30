import React from 'react';
import './Certificates.css'; // Import the CSS file

import profile from './intern.png'; // Ensure you have this image in the right path
import resumeFile from 'file:///C:/Users/manik/OneDrive/Desktop/Prodigy/Prodigy%20InfoTech%20Certificate.pdf'; 

const certificates = [
  {
    image: profile, // Use the imported image variable
    title: 'Web Development',
    description: 'I have chosen web development and successfully completed four out of five tasks using HTML, CSS, and JavaScript. My projects include a responsive landing page, a stopwatch web application, a personal portfolio, and a weather app, all implemented as real-time applications. My experience with web development at Prodigy InfoTech has been truly amazing.',
    file: resumeFile // Use the imported file variable
  },
  // Add more certificates as needed
];

const Certificate = () => {
  return (
    <div className="certificates-container">
      <h1 className="certificates-heading">Internships</h1>
      {certificates.map((cert, index) => (
        <div key={index} className="certificate-card">
          <img src={cert.image} alt={cert.title} className="certificate-image" />
          <div className="certificate-info">
            <h3 className="certificate-title">{cert.title}</h3>
            <p className="certificate-description">{cert.description}</p>
            <a href={cert.file} className="download-button" download>
              Download Certificate
            </a>
          </div>
        </div>
      ))}
      
    </div>
  );
};

export default Certificate;
