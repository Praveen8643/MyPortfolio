import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Building, TrendingUp, Award } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      company: 'AdMagic Inc.',
      position: 'Performance & BI Analyst',
      duration: 'Feb 2025 – Present',
      location: 'Remote - NJ',
      type: 'Full-time',
      icon: Building,
      color: 'from-blue-500 to-cyan-500',
      achievements: [
        'Own and maintain executive KPI dashboards in Power BI, pulling from Salesforce CRM and third-party data sources to give leadership a single source of truth on company performance',
        'Piloting new KPI modules end-to-end—from scoping with business users to validating calculations with IT and running user acceptance testing before production launch',
        'Tightened data pipeline accuracy by 30% and cut manual oversight by 40% by rewriting SQL logic and automating upstream workflows that were producing duplicate records',
        'Documenting and maintaining data dictionaries and system flow maps as part of an ongoing data governance effort—making it easier for new analysts to onboard and for teams to trust their numbers',
        'Running internal BI training sessions to raise analytical literacy across non-technical teams, reducing ad hoc reporting requests to the data team'
      ],
      technologies: ['Power BI', 'Salesforce', 'SQL', 'Data Governance', 'KPI Development']
    },
    {
      company: 'Amusement Park Investment LLC',
      position: 'Operations & Performance Analyst',
      duration: 'Jun 2023 – Jan 2025',
      location: 'MA, USA',
      type: 'Full-time',
      icon: TrendingUp,
      color: 'from-indigo-500 to-purple-500',
      achievements: [
        'Built Power BI dashboards tracking attendance, revenue, and staffing KPIs in real time—reduced weekly reporting prep from ~8 hours to under 2',
        'Dug into revenue and foot-traffic anomalies using SQL and Python; surfaced a scheduling inefficiency that was costing roughly 12% in avoidable labor overhead',
        'Developed time-series forecasting models to project seasonal attendance and sales, directly informing staffing levels and inventory orders 4–6 weeks out',
        'Maintained advanced Excel models for month-end close, budget variance tracking, and ad hoc scenario analysis requested by operations leadership',
        'Ran A/B tests on promotional campaigns, translating results into plain-language briefs that helped the ops team make faster go/no-go decisions',
        'Established a data quality review cadence that caught source errors before they hit leadership reports—cut dashboard correction incidents by roughly half'
      ],
      technologies: ['Power BI', 'SQL', 'Python', 'Excel', 'Time-Series Forecasting', 'A/B Testing']
    },
    {
      company: 'Tata Consultancy Services (TCS)',
      position: 'Jr. Data Analyst',
      duration: 'Jul 2021 – Apr 2023',
      location: 'Hyderabad, India',
      type: 'Full-time',
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-500',
      achievements: [
        'Designed Tableau dashboards for a financial risk client, flagging anomalies that previously required analysts to manually comb through weekly extracts—reduced manual reporting by 30%',
        'Engineered ETL pipelines in Python, SQL, and PySpark on AWS S3 and Snowflake to deliver daily risk and fraud insights to finance teams with zero manual handoff',
        'Identified processing bottlenecks in Spark jobs through performance profiling; optimizations cut job runtime by 30%, recovering roughly 2 hours per daily batch run',
        'Automated five recurring reporting workflows, standardizing output formats and eliminating inconsistencies that were causing downstream reconciliation issues',
        'Partnered with business stakeholders during UAT to verify KPI logic, catching calculation errors before sign-off on two major dashboard releases'
      ],
      technologies: ['Tableau', 'Python', 'SQL', 'PySpark', 'Snowflake', 'AWS S3']
    },
    {
      company: 'Tata Consultancy Services (TCS)',
      position: 'Data Analyst Intern',
      duration: 'Jan 2021 – Jun 2021',
      location: 'Hyderabad, India',
      type: 'Internship',
      icon: Award,
      color: 'from-green-500 to-teal-500',
      achievements: [
        'Validated master data accuracy across a system migration affecting 200K+ records—flagged 3,400 inconsistencies that were corrected before go-live',
        'Designed Excel templates and SQL datasets that cut anomaly detection time by roughly 60% for the data quality review team',
        'Wrote Python QA scripts to automate repetitive data checks, freeing senior analysts from manual validation on daily file deliveries'
      ],
      technologies: ['Python', 'SQL', 'Excel', 'Data Migration', 'QA Automation']
    }
  ];

  const education = [
    {
      institution: 'Southern New Hampshire University',
      degree: 'M.S. Business Analytics',
      duration: 'Dec 2024',
      location: 'Manchester, NH',
      gpa: '4.0',
      honors: 'Charles and Barbara Bickford International Scholarship | Graduate Award for Academic Excellence',
      icon: Award,
      color: 'from-orange-500 to-red-500'
    },
    {
      institution: 'SRKR Engineering College',
      degree: 'B.Tech, Computer Science & Engineering',
      duration: 'Aug 2021',
      location: 'Bhimavaram, India',
      gpa: '3.85',
      honors: 'State Government Merit Scholarship',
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
            My journey in business analytics and BI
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
                              src={`/images/${exp.company.startsWith('AdMagic') ? 'AdMagic Inc..png' : exp.company.startsWith('Tata Consultancy') ? 'Tata Consultancy Services logo.png' : ''}`}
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
                      <div className="space-y-1 text-sm text-slate-400 mb-2">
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
                      <p className="text-slate-400 text-xs italic">{edu.honors}</p>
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
