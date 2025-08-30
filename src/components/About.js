import React from 'react';
import profilePhoto from './mani.jpeg'; // Ensure you have a profile photo in the same directory
import './About.css'; // Import the CSS file

const About = () => {
  return (
    <div className="about-container">
      <div className="about-text">
        <h1>About Me</h1>
        <p>Hello! I'm <strong>Chappidi Naga Manikanta</strong>, a passionate web developer currently in my 3rd year at <strong>KL University</strong>.</p>
        <p>Specializing in creating dynamic and efficient web applications, I am always eager to learn and explore new technologies.</p>
        
        <h2>Skills :</h2>
        <ul>
          <li><strong>Programming Languages:</strong>C, Java, DSA.</li>
          <li><strong>Databases:</strong> MySQL, MongoDB</li>
          <li><strong>Web  Technologies:</strong>HTML, CSS, JSP, Servlets</li>
          <li><strong>Soft Skills:</strong> Communication, collaboration, adaptability, problem-solving, fluency in English</li>
        </ul>
        
        <h2>Certifications :</h2>
       <li>Red Hat Certified.</li>
       <li>Salesforce Certified.</li>
       <li>Scrum Fundamentals Certified.</li>
        
        
        <h2>Project Experience :</h2>
        <ul>
          <li><strong>Banking Application:</strong>
            <ul>
              <li>Developed a banking application with functionalities like user signup, login, fund transfer, and balance retrieval.</li>
              <li><strong>Front-End Technologies:</strong> JavaServer Pages (JSP) and JavaServer Faces (JSF) for dynamic web pages and component-based UI.</li>
              <li><strong>Back-End:</strong> SQL for database management and CRUD operations.</li>
              <li><strong>Server:</strong> JBoss used as the application server for deployment and management.</li>
            </ul>
          </li>
          <li><strong>Online Job Portal:</strong>
            <ul>
              <li>Developed an online job portal with comprehensive job search and application features.</li>
              <li><strong>Frontend Development:</strong> Built using React for a modern and user-friendly interface.</li>
              <li><strong>Backend Development:</strong> Node.js and Express for server-side logic and API management.</li>
              <li><strong>Database:</strong> MongoDB for efficient data storage and retrieval.</li>
            </ul>
          </li>
        </ul>

        <h2>Contact :</h2>
        <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/chappidi-naga-manikanta-9749642b1/" target="_blank" rel="noopener noreferrer">Chappidi Naga Manikanta</a></p>
        <p><strong>Email:</strong> manikanta.ch100@gmail.com</p>
      </div>
      <div className="about-photo">
        <img src={profilePhoto} alt="Chappidi Naga Manikanta" style={{ maxWidth: '80%', height: 'auto', borderRadius: '10px' }} />
      </div>
    </div>
  );
};

export default About;