import React from 'react';
import './Homepage.css';
import profilePic from './mani.jpeg'; // Ensure correct path
import resumeFile from 'file:///C:/JFSD/Documents/NagaManikanta_Resume.pdf';
import { FaLinkedin, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const HomePage = () => {
  return (
    <div className="home-container">
      {/* Left Side - Profile Photo */}
      <div className="photo-container">
        <img src={profilePic} alt="Chappidi Naga Manikanta" className="profile-photo" />
      </div>

      {/* Right Side - Information */}
      <div className="info-container">
        <h2>Hi, I'm <span className="highlight">Chappidi Naga Manikanta</span></h2>
        <p>
        I am a Student at KL University, specializing in web development.
         With a passion for building dynamic and responsive web applications, I leverage modern technologies to create innovative and user-friendly digital experiences.
          I am eager to apply my skills to contribute effectively to challenging projects and continuously expand my technical expertise.
        </p>
        <span>

        </span><span></span>
     <h2>Skills</h2>
     <p>
    
<ul>. Programming: C, Java, DSA.</ul>
<ul>. Databases: MySQL.</ul>
<ul>. Soft Skills: Communication, Problem-Solving, Adaptability.</ul>

     </p>
        <a href={resumeFile} className="download-button" download>Download Resume</a>

        {/* Social Media Links */}
        <div className="social-media">
          <a href="https://www.linkedin.com/in/chappidi-naga-manikanta-9749642b1/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="social-icon linkedin" />
          </a>
          <a href="https://www.instagram.com/mani_rocky.8/" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="social-icon instagram" />
          </a>
          <a href="https://x.com/ch05252250" target="_blank" rel="noopener noreferrer">
            <FaTwitter className="social-icon twitter" />
          </a>
          <a href="https://www.youtube.com/@PhaniTechSpark123" target="_blank" rel="noopener noreferrer">
            <FaYoutube className="social-icon youtube" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default HomePage;