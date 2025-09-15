import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import './Home.css';
import screenshotImage from '../assets/Screenshot 2025-09-13 183458.png';

const Home = () => {
  return (
    <section className="home-section">
      <div className="home-content">
        <div className="text-content">
          <h1>Hi, I'm <span className="highlight">Manish Baral</span></h1>
          <h2>Frontend Developer</h2>
          <p>
            Passionate about learning different skills &
            applying them to solve problem.
          </p>
          <div className="cta-buttons">
            <Link to="/projects" className="btn primary-btn">View My Work</Link>
            <Link to="/contact" className="btn secondary-btn">Contact Me</Link>
          </div>
          <div className="social-icons">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>
        <div className="image-content">
          <div className="profile-image-container">
            <img src={screenshotImage} alt="Profile" className="profile-image" />
          </div>
        </div>
      </div>

    </section>
  );
};

export default Home;