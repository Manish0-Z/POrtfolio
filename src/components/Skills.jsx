import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaDatabase, FaPython } from 'react-icons/fa';
import { SiRedux, SiMongodb, SiExpress, SiTailwindcss, SiTypescript, SiGithub, SiFigma } from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import './Skills.css';

const Skills = () => {
  // Replace with your actual skills
  const skillsData = {
    technical: [
      { name: 'HTML5', icon: <FaHtml5 />},
      { name: 'CSS3', icon: <FaCss3Alt />},
      { name: 'JavaScript', icon: <FaJs />},
      { name: 'React', icon: <FaReact />},
      { name: 'Node.js', icon: <FaNodeJs />},
      { name: 'Express', icon: <SiExpress />},
      { name: 'MongoDB', icon: <SiMongodb />},
      { name: 'Python', icon: <FaPython/>}
    ],
    tools: [
      { name: 'VS Code', icon: <VscCode /> },
      { name: 'Git & GitHub', icon: <SiGithub /> },
      { name: 'Figma', icon: <SiFigma /> }
    ],
    soft: [
      { name: 'Problem Solving'},
      { name: 'Communication'},
      { name: 'Teamwork'},
      { name: 'Creativity'},
    ]
  };

  return (
    <section className="skills-section section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        
        <div className="skills-container">
          <div className="skills-category">
            <h3 className="category-title">Technical Skills</h3>
            <div className="skills-grid">
              {skillsData.technical.map((skill, index) => (
                <div className="skill-card" key={index}>
                  <div className="skill-icon">{skill.icon}</div>
                  <div className="skill-info">
                    <h4 className="skill-name">{skill.name}</h4>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                        data-level={`${skill.level}%`}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* New Tools & Software Section */}
          <div className="skills-category">
            <h3 className="category-title">Tools & Software</h3>
            <div className="skills-grid">
              {skillsData.tools.map((tool, index) => (
                <div className="skill-card" key={index}>
                  <div className="skill-icon">{tool.icon}</div>
                  <div className="skill-info">
                    <h4 className="skill-name">{tool.name}</h4>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${tool.level}%` }}
                        data-level={`${tool.level}%`}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="skills-category">
            <h3 className="category-title">Soft Skills</h3>
            <div className="soft-skills-grid">
              {skillsData.soft.map((skill, index) => (
                <div className="soft-skill-card" key={index}>
                  <div className="soft-skill-info">
                    <h4 className="skill-name">{skill.name}</h4>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                        data-level={`${skill.level}%`}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;