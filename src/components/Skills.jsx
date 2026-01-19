import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import './Skills.css'

const skillCategories = [
  {
    name: 'Languages & Core',
    skills: [
      { name: 'JavaScript', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'HTML/CSS', level: 90 },
      { name: 'Dart', level: 75 },
      { name: 'PL/SQL', level: 65 },
    ]
  },
  {
    name: 'Frameworks & Libraries',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'React Native', level: 80 },
      { name: 'Flutter', level: 78 },
      { name: 'Node.js', level: 85 },
      { name: 'Framer Motion', level: 75 },
    ]
  },
  {
    name: 'SDK & Platform',
    skills: [
      { name: 'Web SDK Development', level: 95 },
      { name: 'SDK Architecture', level: 90 },
      { name: 'Cross-Platform Integration', level: 88 },
      { name: 'Flutter Web SDK', level: 82 },
      { name: 'Smart TV (Tizen/WebOS)', level: 70 },
    ]
  },
  {
    name: 'Tools & Practices',
    skills: [
      { name: 'Git & Version Control', level: 92 },
      { name: 'Webpack/Rollup', level: 80 },
      { name: 'REST APIs', level: 88 },
      { name: 'Developer Experience', level: 90 },
      { name: 'Technical Writing', level: 78 },
    ]
  }
]

const technologies = [
  'JavaScript', 'TypeScript', 'React', 'React Native', 'Flutter',
  'Node.js', 'Web SDK', 'REST APIs', 'Git', 'Webpack',
  'HTML5', 'CSS3', 'Dart', 'Android', 'iOS',
  'Samsung Tizen', 'LG WebOS', 'IoT', 'PL/SQL', 'Siebel'
]

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="skills" id="skills" ref={ref}>
      <div className="grid-pattern" />
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">// Expertise</span>
          <h2 className="section-title">Skills & Technologies</h2>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, catIndex) => (
            <motion.div 
              key={category.name}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * catIndex }}
            >
              <h3 className="category-title">{category.name}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div 
                        className="skill-progress"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ 
                          duration: 1, 
                          delay: 0.3 + (catIndex * 0.1) + (skillIndex * 0.05),
                          ease: 'easeOut'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="tech-cloud"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3 className="cloud-title">Technologies I Work With</h3>
          <div className="tech-tags">
            {technologies.map((tech, index) => (
              <motion.span 
                key={tech}
                className="tech-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.6 + (index * 0.03) }}
                whileHover={{ scale: 1.1, y: -3 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

