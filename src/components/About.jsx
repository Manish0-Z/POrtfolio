import { FaDownload } from 'react-icons/fa';
import './About.css';

const About = () => {
  // Personal information
  const aboutInfo = {
    name: 'Manis Baral',
    title: 'AI & IT Student',
    description: "Hi, I'm Manis 👋 A curious mind who loves exploring how technology can make life better. I'm currently diving deep into AI and backend development, with projects ranging from chatbots to Chrome extensions.\n\nOutside of code, you'll probably find me on a football field, playing guitar 🎸, or brainstorming startup ideas with friends.",
    education: [
      {
        degree: '+2 Level',
        institution: 'Khwopa Higher School',
        year: '2022 - 2024',
        description: 'Studied Computer Science and begin my IT career.'
      },
      {
        degree: 'Bachloers Degree',
        institution: 'Sunway College',
        year: '2024 - Present',
        description: 'Pursuing my IT career '
      }
    ],
  };

  return (
    <section className="about-section section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-text">
          <p>{aboutInfo.description}</p>
        </div>
        
        <div className="timeline-section">
          <div className="timeline-container">
            <div className="timeline-column">
              <h3 className="timeline-title">Education</h3>
              {aboutInfo.education.map((edu, index) => (
                <div className="timeline-item" key={index}>
                  <span className="timeline-date">{edu.year}</span>
                  <h4 className="timeline-item-title">{edu.degree}</h4>
                  <p className="timeline-place">{edu.institution}</p>
                  <p className="timeline-description">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="about-text">
          {/* <p>When I'm not coding, I'll be exploring the latest AI research, contributing to open-source projects, or experimenting with new technologies that push the boundaries of what's possible.</p> */}
        </div>
      </div>
    </section>
  );
};

export default About;