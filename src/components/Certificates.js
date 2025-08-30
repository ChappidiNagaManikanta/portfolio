import React from 'react';
import './Certificates.css'; // Import the CSS file

import awsImage from './scrum.png'; // Ensure you have this image in the correct path
import awsCertificateFile from 'file:///C:/long_memo/ScrumFundamentalsCertified-CHAPPIDINAGAMANIKANTA-1018427.pdf';

import azureImage from './ex-183.png'; // Ensure you have this image in the correct path
import azureCertificateFile from 'file:///C:/long_memo/Redhat_Certificate.pdf';


import azureImage1 from './Salesforce1.png'; // Ensure you have this image in the correct path
import azureCertificateFile1 from 'file:///C:/long_memo/SalesForce.pdf';

const certificates = [
  {
    image: awsImage, // AWS Certificate image
    title: 'Scrum Fundamental Certified',
    description: 'The Certified Scrum Fundamentals (CSF) certification validates a foundational understanding of Scrum principles, roles, events, and artifacts. It covers the core concepts of Agile project management, including iterative development, collaboration, and adaptive planning. This certification is ideal for individuals looking to demonstrate their knowledge of Scrum and Agile methodologies, often used in software development and other project management scenarios.',
    file: awsCertificateFile, // AWS certificate file
  },
  {
    image: azureImage, // Azure Certificate image
    title: 'Redhat',
    description: 'Red Hat Certified Specialist in Containers and Kubernetes.This certification validates expertise in managing and orchestrating containerized applications using Podman, Buildah, and Kubernetes. It covers essential skills such as creating and deploying container images, managing Kubernetes resources, implementing persistent storage, and enforcing container security. Ideal for IT professionals looking to demonstrate proficiency in containerization and Kubernetes orchestration in enterprise environments.',
    file: azureCertificateFile, // Azure certificate file
  },
  {
    image: azureImage1, // Azure Certificate image
    title: 'Salesforce',
    description: 'This certification validates the ability to manage and configure Salesforce applications, focusing on key functionalities such as user management, automation processes, security settings, and reporting. It covers essential skills for customizing the Salesforce platform to meet business needs, including managing data, automation, and dashboards. Ideal for individuals seeking to demonstrate proficiency in administering Salesforce environments and optimizing workflows within the platform.',
    file: azureCertificateFile1, // Azure certificate file
  },
];

const Certificate = () => {
  return (
    <div className="certificates-container">
      <h1 className="certificates-heading">Certificates</h1>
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
