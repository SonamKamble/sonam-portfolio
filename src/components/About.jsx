import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Layers, Rocket, Users } from 'lucide-react'
import './About.css'

const highlights = [
  {
    icon: Code2,
    title: 'SDK Architecture',
    description: 'Designing and shipping scalable, extensible SDKs with focus on backward compatibility'
  },
  {
    icon: Layers,
    title: 'Cross-Platform',
    description: 'Building integrations across Web, Flutter, and Smart TV platforms (Tizen, WebOS)'
  },
  {
    icon: Rocket,
    title: 'Performance',
    description: 'Optimizing for performance, developer experience, and enterprise-scale deployments'
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Working with Product, Engineering, TAMs, and CSMs to resolve enterprise issues'
  }
]

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="about" id="about" ref={ref}>
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">// About Me</span>
          <h2 className="section-title">Who I Am</h2>
        </motion.div>

        <div className="about-content">
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="about-intro">
              I'm a <span className="text-gradient">Senior SDK Engineer</span> at CleverTap with 8+ years 
              of experience building developer tools and cross-platform solutions.
            </p>
            
            <p>
              My expertise lies in Web SDK architecture, JavaScript/TypeScript, and designing 
              developer-facing features that scale. I've shipped critical features like 
              <strong> Visual Builders</strong>, <strong>Product Experiences (Remote Config)</strong>, 
              <strong> Web Channels</strong>, and <strong>Integration Debuggers</strong>.
            </p>
            
            <p>
              I'm passionate about refactoring legacy systems, improving developer experience, 
              and ensuring backward compatibility. I've worked on modernizing cookie data structures, 
              building extensible architectures, and supporting enterprise integrations at scale.
            </p>
            
            <p>
              Beyond the Web SDK, I've conducted POCs for Smart TV platforms including 
              Samsung Tizen and LG WebOS, and I manage ongoing Web SDK feature support 
              within the Flutter SDK ecosystem.
            </p>

            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">8+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">4+</span>
                <span className="stat-label">Years at CleverTap</span>
              </div>
              <div className="stat">
                <span className="stat-number">5</span>
                <span className="stat-label">Companies</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="about-highlights"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {highlights.map((item, index) => (
              <motion.div 
                key={item.title}
                className="highlight-card"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              >
                <div className="highlight-icon">
                  <item.icon size={24} />
                </div>
                <div className="highlight-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About

