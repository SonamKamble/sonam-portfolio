import { motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="grid-pattern" />
      <div className="glow glow-primary hero-glow-1" />
      <div className="glow glow-secondary hero-glow-2" />
      
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.p 
            className="hero-greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="greeting-bracket">{'{'}</span>
            Hello, World! I'm
            <span className="greeting-bracket">{'}'}</span>
          </motion.p>
          
          <motion.h1 
            className="hero-name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Sonam Tamgadge
          </motion.h1>
          
          <motion.h2 
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className="title-static">Senior SDK Engineer</span>
            <span className="title-cursor">_</span>
          </motion.h2>
          
          <motion.p 
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Specializing in <span className="highlight">Web SDK architecture</span>, 
            <span className="highlight"> JavaScript/TypeScript</span>, and 
            <span className="highlight"> cross-platform integrations</span>. 
            Building scalable, developer-friendly solutions at CleverTap.
          </motion.p>
          
          <motion.div 
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <a href="#contact" className="btn btn-primary">
              Get In Touch
            </a>
            <a href="#experience" className="btn btn-secondary">
              View My Work
            </a>
          </motion.div>
          
          <motion.div 
            className="hero-social"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <a 
              href="https://www.linkedin.com/in/sonamkamble/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="https://github.com/KambleSonam" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a 
              href="mailto:ssonamkamble@gmail.com" 
              className="social-link"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="code-window">
            <div className="code-header">
              <div className="code-dots">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <span className="code-filename">sonam.config.ts</span>
            </div>
            <div className="code-body">
              <pre>
                <code>
{`const developer = {
  name: "Sonam Tamgadge",
  role: "Senior SDK Engineer",
  company: "CleverTap",
  experience: "8+ years",
  
  skills: [
    "JavaScript", "TypeScript",
    "React", "Flutter Web",
    "SDK Development"
  ],
  
  focus: [
    "Web SDK Architecture",
    "Developer Experience",
    "Cross-Platform Integration"
  ]
};`}
                </code>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.a 
        href="#about" 
        className="scroll-indicator"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <span>Scroll to explore</span>
        <ChevronDown size={20} className="scroll-arrow" />
      </motion.a>
    </section>
  )
}

export default Hero

