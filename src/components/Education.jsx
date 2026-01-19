import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Award, Calendar } from 'lucide-react'
import './Education.css'

const education = [
  {
    institution: 'G.H. Raisoni College of Engineering, Nagpur',
    degree: 'Bachelor of Engineering (B.E.)',
    field: 'Electrical, Electronics and Communications Engineering',
    period: '2009 – 2013',
    activities: 'IEEE',
    icon: '🎓'
  },
  {
    institution: 'Anand Niketan Arts Commerce Science College, Warora',
    degree: 'Higher Secondary School',
    field: 'Electrical and Electronics Engineering',
    period: 'Mar 2007 – Apr 2009',
    activities: null,
    icon: '📚'
  }
]

const certifications = [
  {
    name: 'Hackerrank Certificate',
    issuer: 'HackerRank',
    issued: 'Mar 2021',
    credentialId: 'F8A1C25A9D21',
    icon: '🏆'
  },
  {
    name: 'Hacker Rank',
    issuer: 'HackerRank',
    issued: 'Sep 2020',
    credentialId: 'CBBF3A173B17',
    icon: '🏆'
  }
]

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="education" id="education" ref={ref}>
      <div className="glow glow-primary education-glow" />
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">// Background</span>
          <h2 className="section-title">Education & Certifications</h2>
        </motion.div>

        <div className="education-grid">
          <motion.div 
            className="education-section"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="section-icon">
              <GraduationCap size={24} />
            </div>
            <h3 className="subsection-title">Education</h3>
            
            <div className="education-list">
              {education.map((edu, index) => (
                <motion.div 
                  key={edu.institution}
                  className="education-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                >
                  <span className="edu-icon">{edu.icon}</span>
                  <div className="edu-content">
                    <h4 className="edu-institution">{edu.institution}</h4>
                    <p className="edu-degree">{edu.degree}</p>
                    <p className="edu-field">{edu.field}</p>
                    <div className="edu-meta">
                      <span className="edu-period">
                        <Calendar size={14} />
                        {edu.period}
                      </span>
                      {edu.activities && (
                        <span className="edu-activities">Activities: {edu.activities}</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="certifications-section"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="section-icon">
              <Award size={24} />
            </div>
            <h3 className="subsection-title">Certifications</h3>
            
            <div className="certifications-list">
              {certifications.map((cert, index) => (
                <motion.div 
                  key={cert.credentialId}
                  className="cert-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                >
                  <span className="cert-icon">{cert.icon}</span>
                  <div className="cert-content">
                    <h4 className="cert-name">{cert.name}</h4>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <div className="cert-meta">
                      <span className="cert-date">Issued {cert.issued}</span>
                      <span className="cert-id">ID: {cert.credentialId}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Education

