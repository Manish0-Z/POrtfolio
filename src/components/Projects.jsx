import { useState } from 'react';
import AnimeShopImage from '../assets/anime-store.svg';
import SmartParkingImage from '../assets/smart-parking.svg';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: 'MOM',
      image: SmartParkingImage,
      description: 'An AI powered chatbot is designed to provide support assist new mother through their after baby birth stage. New mother faces many new challenges and uncertainties during this period, and the chatbot aims to offer guidance, resources, and a listening ear to help them navigate this transition.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/yourusername/mom-chatbot',
      demo: 'https://mom-chatbot.herokuapp.com',
    },
    {
      id: 2,
      title: 'Anime Shop',
      image: AnimeShopImage,
      description: 'An e-commerce platform for buying and selling anime merchandise, including figures, posters, and clothing.',
      technologies: ['HTML', 'CSS'],
      github: 'https://github.com/yourusername/anime-shop',
      demo: 'https://anime-shop-demo.netlify.app',
    },
    {
      id: 3,
      title: 'Smart Car Parking System',
      image: SmartParkingImage,
      description: 'A smart car parking system that uses IoT technology to monitor and manage parking spaces in real-time.',
      technologies: ['IoT'],
      github: 'https://github.com/yourusername/smart-parking',
      demo: 'https://smart-parking-demo.vercel.app',
    },
  ];

  return (
    <section className="projects-section section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        
        {/* Removed the filter buttons */}
        
        <div className="projects-grid">
          {projectsData.map(project => (
            <div className="project-card" key={project.id}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span className="tech-tag" key={index}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;