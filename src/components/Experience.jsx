import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react'
import './Experience.css'

const experiences = [
  {
    company: 'CleverTap',
    logo: '🚀',
    roles: [
      {
        title: 'Senior SDK Engineer',
        period: 'Jan 2024 - Present',
        duration: '2 yrs 1 mo',
        location: 'Remote',
        description: 'As a Senior / Staff Engineer at CleverTap, I drive the design, development, and evolution of the CleverTap Web SDK and its cross-platform integrations. I own end-to-end delivery of critical SDK features—from POCs and architecture to implementation and production release.',
        highlights: [
          'Core contributor and owner of CleverTap Web SDK, delivering high-impact features for enterprise customers',
          'Implemented and released Product Experiences (Remote Config) and Visual Builder / Point & Click capabilities',
          'Built and shipped new Web Channels including Web Inbox, Web Popup (Image Only), and Drag & Drop templates',
          'Performed POC, implementation, and release of Web SDK support in Flutter SDK',
          'Refactored legacy code, restructured cookie data, and wrote extensible architecture',
          'Revamped clevertap-node, updated Leanplum JavaScript SDK, and cleaned up TypeScript repositories',
          'Conducted POCs for Smart TV platforms (Samsung Tizen, LG WebOS)',
        ],
        skills: ['React.js', 'JavaScript', 'TypeScript', 'SDK Development', 'Flutter Web', 'Node.js']
      },
      {
        title: 'SDK Engineer',
        period: 'Jan 2022 - Dec 2023',
        duration: '2 yrs',
        location: 'Remote',
        description: 'Contributed to the development and maintenance of CleverTap Web SDK, implementing new features and supporting enterprise integrations.',
        highlights: [],
        skills: ['JavaScript', 'TypeScript', 'Web SDK', 'Integration']
      }
    ]
  },
  {
    company: 'Xansr Technologies',
    logo: '🏭',
    roles: [
      {
        title: 'React Developer',
        period: 'Oct 2021 - Dec 2021',
        duration: '3 mos',
        location: 'Remote',
        description: 'Developed React web applications for workflow and inventory management for a leading car manufacturing company.',
        highlights: [
          'Built application for workflow and inventory management',
          'Reduced turnaround time for inspection processes',
          'Provided comprehensive insights into inspection workflow'
        ],
        skills: ['React.js', 'JavaScript', 'Web Development']
      }
    ]
  },
  {
    company: 'Freelance Developer',
    logo: '💻',
    roles: [
      {
        title: 'Application Developer',
        period: 'Jan 2020 - Feb 2021',
        duration: '1 yr 2 mos',
        location: 'Nagpur, Maharashtra',
        description: 'Worked as a freelance developer, building mobile and web applications for various clients.',
        highlights: [
          'Designed and developed React Native application for online movie streaming',
          'Built Flutter application for property locator and information entry',
          'Developed Flutter application for employee work monitoring and customer support'
        ],
        skills: ['React Native', 'Flutter', 'Mobile Development']
      }
    ]
  },
  {
    company: 'Dhundhoo',
    logo: '📍',
    roles: [
      {
        title: 'Developer',
        period: 'Jan 2017 - Jan 2020',
        duration: '3 yrs 1 mo',
        location: 'Greater Hyderabad Area',
        description: 'Dhundhoo is a one-stop tracking platform for all tracking needs, innovating IoT and engineering solutions in tracking and security.',
        highlights: [
          'UX/UI Development',
          'Building, managing, and validating tech road-map',
          'Android, iOS and Web development',
          'Architecting and developing IoT solutions and services'
        ],
        skills: ['Android', 'iOS', 'Web Development', 'IoT', 'UX/UI']
      }
    ]
  },
  {
    company: 'Tata Consultancy Services',
    logo: '🏢',
    roles: [
      {
        title: 'System Engineer',
        period: 'Feb 2014 - Dec 2016',
        duration: '2 yrs 11 mos',
        location: 'Mumbai Metropolitan Region',
        description: 'Managed and supported Siebel Application for TCS Sales users. Building PL/SQL queries for client requirements.',
        highlights: [
          'Managed Siebel Application for TCS Sales users',
          'Built PL/SQL queries for client requirements'
        ],
        skills: ['Siebel', 'PL/SQL', 'Application Support']
      }
    ]
  }
]

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="experience" id="experience" ref={ref}>
      <div className="glow glow-secondary experience-glow" />
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">// Career</span>
          <h2 className="section-title">Experience</h2>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, expIndex) => (
            <motion.div 
              key={exp.company}
              className="experience-item"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * expIndex }}
            >
              <div className="timeline-marker">
                <span className="timeline-dot" />
                <span className="timeline-line" />
              </div>

              <div className="experience-card">
                <div className="experience-header">
                  <span className="company-logo">{exp.logo}</span>
                  <div className="company-info">
                    <h3 className="company-name">{exp.company}</h3>
                    {exp.roles.length > 1 && (
                      <span className="company-tenure">
                        {exp.roles[exp.roles.length - 1].period.split(' - ')[0]} - {exp.roles[0].period.split(' - ')[1]}
                      </span>
                    )}
                  </div>
                </div>

                <div className="roles-list">
                  {exp.roles.map((role, roleIndex) => (
                    <div key={roleIndex} className="role-item">
                      <div className="role-header">
                        <h4 className="role-title">{role.title}</h4>
                        <div className="role-meta">
                          <span className="role-period">
                            <Calendar size={14} />
                            {role.period} · {role.duration}
                          </span>
                          <span className="role-location">
                            <MapPin size={14} />
                            {role.location}
                          </span>
                        </div>
                      </div>

                      <p className="role-description">{role.description}</p>

                      {role.highlights.length > 0 && (
                        <ul className="role-highlights">
                          {role.highlights.map((highlight, hIndex) => (
                            <li key={hIndex}>{highlight}</li>
                          ))}
                        </ul>
                      )}

                      {role.skills.length > 0 && (
                        <div className="role-skills">
                          {role.skills.map((skill) => (
                            <span key={skill} className="skill-tag">{skill}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

