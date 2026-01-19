import { motion } from 'framer-motion'
import { Heart, Github, Linkedin, Mail } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <span className="logo-bracket">{'<'}</span>
              <span className="logo-text">ST</span>
              <span className="logo-bracket">{'/>'}</span>
            </a>
            <p className="footer-tagline">
              Building scalable SDKs & developer experiences
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-nav">
              <a href="#about">About</a>
              <a href="#experience">Experience</a>
              <a href="#skills">Skills</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div className="footer-social">
            <a 
              href="https://www.linkedin.com/in/sonamkamble/" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href="https://github.com/KambleSonam" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a 
              href="mailto:ssonamkamble@gmail.com"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} Sonam Tamgadge. All rights reserved.
          </p>
          <p className="built-with">
            Built with <Heart size={14} className="heart-icon" /> using React
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

