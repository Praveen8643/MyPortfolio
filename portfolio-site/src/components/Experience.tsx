import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Building, TrendingUp, Award } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      company: 'Ad Magic Inc.',
      position: 'Business Data Analyst',
      duration: 'Feb 2025 – Present',
      location: 'Boston, MA',
      type: 'Full-time',
      icon: Building,
      color: 'from-blue-500 to-cyan-500',
      achievements: [
        'Improved Salesforce–Tableau integration for performance tracking',
        'Built 12+ reports uncovering 53% incomplete records',
        'Automated alerts with Apex/Flows, cutting oversight by 40%',
        'Enhanced data quality and reporting accuracy across departments',
        'Active participant in Salesforce conferences and professional development'
      ],
      technologies: ['Salesforce', 'Tableau', 'Apex', 'SOQL', 'Data Integration']
    },
    {
      company: 'Amusement Park Investment LLC',
      position: 'Marketing Data Analyst',
      duration: 'Jan 2023 – Present',
      location: 'MA, USA',
      type: 'Full-time',
      icon: TrendingUp,
      color: 'from-indigo-500 to-purple-500',
      achievements: [
        'Analyzed marketing and operations data to identify trends that supported measurable improvements in customer engagement and revenue',
        'Built automated Tableau dashboards, reducing manual reporting time by roughly 30–40% and improving KPI visibility',
        'Used SQL and Python to clean, integrate, and model datasets, improving accuracy and speed of segmentation, forecasting, and performance analysis',
        'Assessed campaign impact through pre/post analysis and A/B tests, helping improve ROI and promotional effectiveness',
        'Identified behavioral and sales patterns that supported pricing, targeting, and promotional strategies, contributing to higher response rates',
        'Developed foot-traffic and sales forecasts using statistical and time-series techniques to support staffing and inventory planning',
        'Translated analytical insights into clear recommendations for marketing and operations teams'
      ],
      technologies: ['SQL', 'Python', 'Tableau', 'Excel', 'Snowflake', 'AWS', 'A/B Testing', 'Segmentation', 'Forecasting', 'Reporting Automation']
    },
    {
      company: 'Tata Consultancy Services',
      position: 'Jr. Data Analyst',
      duration: 'Aug 2021 – Mar 2023',
      location: 'Hyderabad, India',
      type: 'Full-time',
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-500',
      achievements: [
        'Designed Tableau dashboards reducing manual reporting by 30%',
        'Built pipelines with Python/SQL/Snowflake for risk insights',
        'Optimized Spark jobs for 30% faster processing',
        'Delivered actionable insights to senior management'
      ],
      technologies: ['Python', 'SQL', 'Snowflake', 'Tableau', 'Apache Spark', 'Risk Analytics']
    },
    {
      company: 'Tata Consultancy Services',
      position: 'Data Analyst Intern',
      duration: 'Jan 2021 – Jun 2021',
      location: 'Hyderabad, India',
      type: 'Internship',
      icon: Award,
      color: 'from-green-500 to-teal-500',
      achievements: [
        'Supported migration projects with SQL/Excel templates',
        'Automated QA checks in Python, improving reporting accuracy',
        'Gained hands-on experience with enterprise data systems',
        'Contributed to data quality improvement initiatives'
      ],
      technologies: ['Python', 'SQL', 'Excel', 'Data Migration', 'QA Automation']
    }
  ];

  const education = [
    {
      institution: 'Southern New Hampshire University',
      degree: 'M.S. in Business Analytics',
      duration: '2023 – 2025',
      location: 'Manchester, NH',
      gpa: '3.97',
      icon: Award,
      color: 'from-orange-500 to-red-500'
    },
    {
      institution: 'SRKR Engineering College',
      degree: 'B.Tech in Civil Engineering',
      duration: '2017 – 2021',
      location: 'Bhimavaram, India',
      gpa: '3.6',
      icon: Building,
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold gradient-text mb-6"
          >
            Experience & Education
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-300 max-w-3xl mx-auto"
          >
            My journey in data analytics and business intelligence
          </motion.p>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="mb-20"
        >
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">Professional Experience</h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-teal-500"></div>
            
            {experiences.map((exp) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={`${exp.company}-${exp.position}`}
                  variants={itemVariants}
                  className="relative flex items-start mb-12 last:mb-0"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full border-4 border-slate-900 z-10"></div>
                  
                  {/* Content */}
                  <div className="ml-16 flex-1">
                    <motion.div
                      whileHover={{ scale: 1.02, x: 10 }}
                      className="glass p-6 rounded-xl group hover:neon-glow transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-white p-1 flex items-center justify-center">
                            <img 
                              src={`/images/${exp.company === 'Ad Magic Inc.' ? 'AdMagic Inc..png' : exp.company === 'Tata Consultancy Services' ? 'Tata Consultancy Services logo.png' : ''}`}
                              alt={`${exp.company} logo`}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div>
                            <h4 className="text-xl font-semibold text-white">{exp.position}</h4>
                            <p className="text-cyan-400 font-medium">{exp.company}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-1 text-slate-400 text-sm mb-1">
                            <Calendar size={14} />
                            <span>{exp.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-slate-400 text-sm">
                            <MapPin size={14} />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${exp.color} text-white`}>
                          {exp.type}
                        </span>
                      </div>

                      <div className="mb-4">
                        <h5 className="text-white font-medium mb-2">Key Achievements:</h5>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start space-x-2 text-slate-300 text-sm">
                              <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h5 className="text-white font-medium mb-2">Technologies:</h5>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech, idx) => (
                            <span key={idx} className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs font-mono">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">Education</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu) => {
              const Icon = edu.icon;
              return (
                <motion.div
                  key={`${edu.institution}-${edu.degree}`}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="glass p-6 rounded-xl group hover:neon-glow transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-white p-1 flex items-center justify-center">
                      <img 
                        src={`/images/${edu.institution === 'Southern New Hampshire University' ? 'snhu logo.jpg' : edu.institution === 'SRKR Engineering College' ? 'SRKR Engineering college logo.svg' : ''}`}
                        alt={`${edu.institution} logo`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white mb-1">{edu.degree}</h4>
                      <p className="text-cyan-400 font-medium mb-2">{edu.institution}</p>
                      <div className="space-y-1 text-sm text-slate-400">
                        <div className="flex items-center space-x-2">
                          <Calendar size={14} />
                          <span>{edu.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin size={14} />
                          <span>{edu.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Award size={14} />
                          <span>GPA: {edu.gpa}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;