import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Server, Shield, Zap, Globe, Cpu } from 'lucide-react';
import { useMagneticHover } from '../hooks/useMagneticHover';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState(0);
  
  // Magnetic hover refs for project selector buttons
  const magneticRef1 = useMagneticHover({ strength: 0.2, range: 40 });
  const magneticRef2 = useMagneticHover({ strength: 0.2, range: 40 });
  const magneticRef3 = useMagneticHover({ strength: 0.2, range: 40 });
  
  const magneticRefs = [magneticRef1, magneticRef2, magneticRef3];

  const projects = [
    {
      title: 'Multi-Cloud Kubernetes Platform Engineering',
      description: 'Architected and managed 15+ Kubernetes clusters across AWS and Azure using Rancher, maintaining 99.9%+ platform availability for 20+ microservices.',
      longDescription: 'Reduced time-to-market by 40% by containerizing workloads and standardizing deployment workflows. Implemented GitOps via ArgoCD and built full-stack observability with Prometheus, Grafana, and ELK Stack.',
      technologies: ['Kubernetes', 'Rancher', 'Terraform', 'ArgoCD', 'AWS', 'Azure'],
      liveUrl: null,
      githubUrl: null,
      category: 'Platform Engineering',
      icon: Server,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Enterprise Cloud Migration & DevSecOps',
      description: 'Led the migration of 30+ on-premises applications to AWS and Azure in a regulated financial environment, reducing costs by ~25%.',
      longDescription: 'Automated environment setup from 2 days to 2 hours using Python-based CloudFormation templates. Employed HashiCorp Vault for enterprise secrets management, achieving 100% rotation compliance.',
      technologies: ['AWS', 'Jenkins', 'HashiCorp Vault', 'Python', 'CloudFormation'],
      liveUrl: null,
      githubUrl: null,
      category: 'Cloud & Security',
      icon: Shield,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Automated CI/CD Infrastructure',
      description: 'Designed and maintained Jenkins and GitLab CI/CD pipelines enabling zero-downtime release strategies and 3x deployment frequency.',
      longDescription: 'Automated routine infrastructure tasks using Ansible playbooks, reducing manual operational toil by 50%. Secured middleware environments using CyberArk for privileged access management.',
      technologies: ['Jenkins', 'Ansible', 'GitLab CI', 'Docker', 'Splunk', 'CyberArk'],
      liveUrl: null,
      githubUrl: null,
      category: 'Automation',
      icon: Zap,
      color: 'from-green-500 to-teal-500'
    }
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
    <section id="projects" className="py-20 relative">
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
            Featured Projects
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-300 max-w-3xl mx-auto"
          >
            Cloud Infrastructure, Platform Engineering, and DevSecOps in action
          </motion.p>
        </motion.div>

        {/* Project Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.button
                key={project.title}
                ref={magneticRefs[index] as React.RefObject<HTMLButtonElement>}
                onClick={() => setSelectedProject(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedProject === index
                    ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg shadow-cyan-500/20'
                    : 'glass text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon size={20} />
                <span>{project.category}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Project Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedProject}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl overflow-hidden group"
          >
            <div className="grid lg:grid-cols-2 gap-8 p-8">
              {/* Project Image Placeholder (Styled like Ram's) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative group"
              >
                <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                    <div className="text-center">
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${projects[selectedProject].color} flex items-center justify-center shadow-lg`}>
                        {React.createElement(projects[selectedProject].icon, { size: 32, className: "text-white" })}
                      </div>
                      <p className="text-slate-400 text-sm font-mono tracking-widest uppercase">Infrastructure Deployment</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Project Details */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter bg-gradient-to-r ${projects[selectedProject].color} text-white`}>
                      {projects[selectedProject].category}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">
                    {projects[selectedProject].title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    {projects[selectedProject].description}
                  </p>
                  <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                    <p className="text-slate-400 leading-relaxed text-sm italic">
                      {projects[selectedProject].longDescription}
                    </p>
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {projects[selectedProject].technologies.map((tech, index) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="px-3 py-1 bg-slate-700/50 text-orange-400 border border-orange-500/20 rounded-full text-sm font-mono"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;