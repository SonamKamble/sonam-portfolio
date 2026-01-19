import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Linkedin, Github, MapPin, Send } from 'lucide-react'
import './Contact.css'

const contactLinks = [
  {
    name: 'Email',
    value: 'ssonamkamble@gmail.com',
    href: 'mailto:ssonamkamble@gmail.com',
    icon: Mail
  },
  {
    name: 'LinkedIn',
    value: 'linkedin.com/in/sonamkamble',
    href: 'https://www.linkedin.com/in/sonamkamble/',
    icon: Linkedin
  },
  {
    name: 'GitHub',
    value: 'github.com/KambleSonam',
    href: 'https://github.com/KambleSonam',
    icon: Github
  },
  {
    name: 'Location',
    value: 'India (Remote)',
    href: null,
    icon: MapPin
  }
]

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="grid-pattern" />
      <div className="glow glow-secondary contact-glow-1" />
      <div className="glow glow-primary contact-glow-2" />
      
      <div className="container">
        <motion.div 
          className="section-header contact-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">// Get In Touch</span>
          <h2 className="section-title">Let's Connect</h2>
          <p className="contact-intro">
            I'm always open to discussing new opportunities, interesting projects, 
            or ways to collaborate. Feel free to reach out!
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="contact-terminal">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <span className="terminal-title">contact.sh</span>
              </div>
              <div className="terminal-body">
                <div className="terminal-line">
                  <span className="prompt">$</span>
                  <span className="command">cat contact_info.json</span>
                </div>
                <pre className="terminal-output">
{`{
  "status": "Open to opportunities",
  "response_time": "< 24 hours",
  "preferred": ["Email", "LinkedIn"],
  "timezone": "IST (UTC+5:30)"
}`}
                </pre>
                <div className="terminal-line">
                  <span className="prompt">$</span>
                  <span className="cursor">_</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="contact-links"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {contactLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                target={link.href?.startsWith('http') ? '_blank' : undefined}
                rel={link.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`contact-card ${!link.href ? 'no-link' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                whileHover={link.href ? { scale: 1.02, x: 8 } : {}}
              >
                <div className="contact-icon">
                  <link.icon size={24} />
                </div>
                <div className="contact-details">
                  <span className="contact-label">{link.name}</span>
                  <span className="contact-value">{link.value}</span>
                </div>
                {link.href && <Send size={18} className="contact-arrow" />}
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div 
          className="contact-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <p className="cta-text">Ready to work together?</p>
          <a href="mailto:ssonamkamble@gmail.com" className="btn btn-primary btn-lg">
            <Mail size={18} />
            Say Hello
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact

