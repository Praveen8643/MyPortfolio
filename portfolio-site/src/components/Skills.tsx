import React from 'react';
import { motion } from 'framer-motion';
import { Code, Cloud, Terminal, ShieldCheck, Cpu, Zap, Database, Server, Globe, Activity } from 'lucide-react';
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
      title: 'Cloud Platforms',
      icon: Cloud,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'AWS (EKS, Lambda, S3)', level: 95, icon: Cloud },
        { name: 'Azure (AKS, DevOps)', level: 90, icon: Cloud },
        { name: 'GCP (GKE, Compute)', level: 85, icon: Cloud },
        { name: 'Rancher / Bare Metal', level: 90, icon: Server },
        { name: 'Cloud Architecture', level: 95, icon: Globe },
      ]
    },
    {
      title: 'IaC & Automation',
      icon: Cpu,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Terraform (SME)', level: 95, icon: Cpu },
        { name: 'Ansible / Puppet', level: 85, icon: Cpu },
        { name: 'Helm / K8s Operators', level: 90, icon: Cpu },
        { name: 'CloudFormation / ARM', level: 85, icon: Cpu },
        { name: 'Python / Bash Scripting', level: 90, icon: Terminal },
      ]
    },
    {
      title: 'CI/CD & DevSecOps',
      icon: Zap,
      color: 'from-yellow-500 to-orange-500',
      skills: [
        { name: 'Jenkins / GitLab CI', level: 95, icon: Zap },
        { name: 'ArgoCD / GitOps', level: 90, icon: Zap },
        { name: 'GitHub Actions', level: 90, icon: Zap },
        { name: 'HashiCorp Vault', level: 95, icon: ShieldCheck },
        { name: 'SonarQube / Security', level: 85, icon: ShieldCheck },
      ]
    },
    {
      title: 'Observability',
      icon: ShieldCheck,
      color: 'from-green-500 to-teal-500',
      skills: [
        { name: 'Prometheus / Grafana', level: 90, icon: Activity },
        { name: 'ELK Stack', level: 85, icon: Database },
        { name: 'Splunk / CloudWatch', level: 90, icon: Activity },
        { name: 'New Relic / Dynatrace', level: 85, icon: Activity },
        { name: 'SRE / Incident Mgt', level: 90, icon: ShieldCheck },
      ]
    },
    {
      title: 'Data & Middleware',
      icon: Database,
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'PostgreSQL / MySQL', level: 90, icon: Database },
        { name: 'Redis / MongoDB', level: 85, icon: Database },
        { name: 'Apache Tomcat / JBoss', level: 90, icon: Server },
        { name: 'Kafka / SNS / SQS', level: 80, icon: Zap },
      ]
    }
  ];

  const certifications = [
    { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services' },
    { name: 'Certified Kubernetes Administrator', issuer: 'Cloud Native Computing Foundation' },
    { name: 'HashiCorp Certified: Terraform Associate', issuer: 'HashiCorp' },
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
            Cloud Platforms · IaC & Automation · CI/CD · Observability · SRE
          </motion.p>
        </motion.div>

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
                <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="flex items-center">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} mr-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={24} className="text-white group-hover:rotate-12 transition-transform duration-300" />
                    </div>
                    <h3 className="text-xl font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-teal-400 group-hover:bg-clip-text transition-all duration-300">{category.title}</h3>
                  </div>
                  {category.title === 'Cloud Platforms' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-yellow-500 px-2 py-1 rounded-full"
                    >
                      <span className="text-white text-[10px] font-bold tracking-tighter">AWS Certified</span>
                    </motion.div>
                  )}
                </div>
                
                <div className="space-y-3 relative z-10">
                  {category.skills.map((skill, skillIndex) => {
                    const SkillIcon = skill.icon || Code;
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