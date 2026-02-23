import React from 'react';
import { motion } from 'framer-motion';
import { Code, BarChart3, Cloud, TrendingUp, Zap } from 'lucide-react';
import { useMagneticHover } from '../hooks/useMagneticHover';

const Skills: React.FC = () => {
  // Magnetic hover refs for skill category cards
  const skillMagneticRefs = [
    useMagneticHover({ strength: 0.25, range: 60 }),
    useMagneticHover({ strength: 0.25, range: 60 }),
    useMagneticHover({ strength: 0.25, range: 60 }),
    useMagneticHover({ strength: 0.25, range: 60 }),
    useMagneticHover({ strength: 0.25, range: 60 })
  ];

  const skillCategories = [
    {
      title: 'BI & Visualization',
      icon: BarChart3,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'Tableau', level: 95, icon: BarChart3 },
        { name: 'Power BI', level: 95, icon: BarChart3 },
        { name: 'KPI Development', level: 90, icon: BarChart3 },
        { name: 'Data Visualization', level: 95, icon: BarChart3 },
        { name: 'Executive Dashboarding', level: 90, icon: BarChart3 },
      ]
    },
    {
      title: 'Analysis',
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Root Cause Analysis', level: 90, icon: TrendingUp },
        { name: 'Operational Analysis', level: 90, icon: TrendingUp },
        { name: 'Productivity Analysis', level: 85, icon: TrendingUp },
        { name: 'Forecasting', level: 90, icon: TrendingUp },
        { name: 'A/B Testing', level: 85, icon: TrendingUp },
        { name: 'FP&A', level: 85, icon: TrendingUp },
      ]
    },
    {
      title: 'Data',
      icon: Code,
      color: 'from-green-500 to-teal-500',
      skills: [
        { name: 'SQL', level: 95, icon: Code },
        { name: 'Python', level: 90, icon: Code },
        { name: 'Advanced Excel (PivotTables, Power Query, Scenario Analysis)', level: 95, icon: Code },
        { name: 'ETL', level: 90, icon: Code },
        { name: 'Data Governance', level: 85, icon: Code },
        { name: 'Data Quality', level: 90, icon: Code },
      ]
    },
    {
      title: 'Platforms',
      icon: Cloud,
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Salesforce', level: 90, icon: Cloud },
        { name: 'Snowflake', level: 90, icon: Cloud },
        { name: 'AWS (S3, RDS, Lambda)', level: 85, icon: Cloud },
        { name: 'MySQL', level: 90, icon: Cloud },
        { name: 'PostgreSQL', level: 85, icon: Cloud },
        { name: 'GitHub', level: 85, icon: Cloud },
      ]
    },
    {
      title: 'Automation & Reporting',
      icon: Zap,
      color: 'from-yellow-500 to-orange-500',
      skills: [
        { name: 'Data Pipelines', level: 90, icon: Zap },
        { name: 'Reporting Automation', level: 95, icon: Zap },
        { name: 'Time-Series Forecasting', level: 85, icon: Zap },
        { name: 'Data Quality Review', level: 90, icon: Zap },
      ]
    }
  ];

  const certifications = [
    { name: 'Succeed in the Age of AI', issuer: 'Udemy' },
    { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
    { name: 'Advanced Data Analysis', issuer: 'Udemy' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section id="skills" className="py-20 relative">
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
            Skills & Expertise
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-300 max-w-3xl mx-auto"
          >
            BI & Visualization · Analysis · Data · Platforms · Automation
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                ref={skillMagneticRefs[index] as React.RefObject<HTMLDivElement>}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass p-6 rounded-xl group hover:neon-glow transition-all duration-300 relative overflow-hidden"
              >
                {/* Animated background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="flex items-center">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} mr-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={24} className="text-white group-hover:rotate-12 transition-transform duration-300" />
                    </div>
                    <h3 className="text-xl font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-teal-400 group-hover:bg-clip-text transition-all duration-300">{category.title}</h3>
                  </div>
                  {/* AWS Certification Badge */}
                  {category.title === 'Platforms' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-yellow-500 px-2 py-1 rounded-full"
                    >
                      <img 
                        src="/images/aws-certified-cloud-practitioner.png" 
                        alt="AWS Certified" 
                        className="w-5 h-5 object-contain"
                      />
                      <span className="text-white text-xs font-medium">Certified</span>
                    </motion.div>
                  )}
                </div>
                
                <div className="space-y-3 relative z-10">
                  {category.skills.map((skill, skillIndex) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div key={skill.name} className="space-y-2 group/skill">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 min-w-0">
                            <SkillIcon size={16} className="text-slate-400 flex-shrink-0 group-hover/skill:text-cyan-400 transition-colors duration-300" />
                            <span className="text-slate-300 text-sm group-hover/skill:text-white transition-colors duration-300 font-mono truncate">{skill.name}</span>
                          </div>
                          <span className="text-slate-400 text-sm flex-shrink-0 ml-2 group-hover/skill:text-cyan-400 transition-colors duration-300 font-mono">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: skillIndex * 0.1 }}
                            className={`h-2 rounded-full bg-gradient-to-r ${category.color} group-hover/skill:shadow-lg group-hover/skill:shadow-cyan-500/30 transition-all duration-300`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h3 className="text-2xl font-semibold text-white mb-8">Certifications</h3>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="glass p-6 rounded-xl text-center group hover:neon-glow transition-all duration-300"
              >
                <div className="text-lg font-semibold text-white mb-2">{cert.name}</div>
                <div className="text-sm text-slate-400">{cert.issuer}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
