import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Eye, BarChart3, Zap } from 'lucide-react';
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
      title: 'Alchemy Editor: Real-Time 2D/3D Visual Editor with Collaborative Features',
      description: 'The client lacked a high-performance, collaborative design platform with real-time editing and professional-grade features (like print-ready export and keyframe animation) needed to scale creative production across multiple teams.',
      longDescription: 'Architected a real-time 2D/3D hybrid visual editor with collaborative Y.js/WebSocket syncing, advanced design tools, and a modular, high-performance architecture delivering 60 fps rendering at scale. Built with Next.js, TypeScript, and Three.js to create a professional-grade design platform comparable to Illustrator/Figma-level tools.',
      technologies: ['Next.js', 'TypeScript', 'Three.js', 'Y.js', 'WebSockets'],
      liveUrl: 'https://alchemy.admagic.com/',
      githubUrl: null,
      category: 'Web Development',
      icon: Eye,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Teanantship: Multi-Tenant Listing Platform with Scalable Architecture',
      description: 'Organizations needed a scalable listing platform that could support multiple regional sites under one architecture, with user submissions, admin approval workflows, and role-based access control to manage content efficiently across different markets.',
      longDescription: 'Developed a comprehensive multi-tenant listing platform using Next.js and Payload CMS with user submissions, admin approval workflows, role-based access, and reusable business-logic modules supporting multiple regional sites under one scalable architecture. The platform enables seamless content management and distribution across different markets while maintaining centralized control.',
      technologies: ['Next.js', 'Payload CMS', 'TypeScript', 'Multi-Tenant Architecture'],
      liveUrl: null,
      githubUrl: null,
      category: 'Web Development',
      icon: Zap,
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'Interactive Geospatial Tableau Dashboard: Seasonal Border-Crossing Analysis',
      description: 'Leadership needed better insights into seasonal border-crossing trends and regional movement patterns to make informed operational decisions, but existing reports lacked interactive geospatial visualization capabilities.',
      longDescription: 'Developed an Interactive Geospatial Tableau Dashboard enabling leadership to analyze seasonal border-crossing trends and uncover regional movement patterns for operational decision-making. The dashboard provides drill-down capabilities, interactive maps, and trend analysis to support strategic planning and resource allocation.',
      technologies: ['Tableau', 'SQL', 'Data Visualization', 'Geospatial Analysis'],
      liveUrl: null,
      githubUrl: 'https://github.com/RamVanapalli/Border-Crossing-Dashboard-Tableau-',
      category: 'Data Visualization',
      icon: BarChart3,
      color: 'from-blue-500 to-cyan-500'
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
            A showcase of my best work in data analytics, automation, and web development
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
                    ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white'
                    : 'glass text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon size={20} />
                <span>{project.title}</span>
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
              {/* Project Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative group"
              >
                <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                    <div className="text-center">
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${projects[selectedProject].color} flex items-center justify-center`}>
                        {React.createElement(projects[selectedProject].icon, { size: 32, className: "text-white" })}
                      </div>
                      <p className="text-slate-400 text-sm">Project Screenshot</p>
                    </div>
                  </div>
                </div>
                
                {/* Overlay with links */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center space-x-4">
                  {projects[selectedProject].liveUrl && (
                    <motion.a
                      href={projects[selectedProject].liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      className="bg-white text-black px-4 py-2 rounded-full font-medium flex items-center space-x-2"
                    >
                      <ExternalLink size={16} />
                      <span>Live Demo</span>
                    </motion.a>
                  )}
                  {projects[selectedProject].githubUrl && (
                    <motion.a
                      href={projects[selectedProject].githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      className="bg-gray-800 text-white px-4 py-2 rounded-full font-medium flex items-center space-x-2"
                    >
                      <Github size={16} />
                      <span>View Code</span>
                    </motion.a>
                  )}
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
                    <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${projects[selectedProject].color} text-white`}>
                      {projects[selectedProject].category}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">
                    {projects[selectedProject].title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    {projects[selectedProject].description}
                  </p>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    {projects[selectedProject].longDescription}
                  </p>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {projects[selectedProject].technologies.map((tech, index) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-sm font-mono"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 pt-4">
                  {projects[selectedProject].liveUrl && (
                    <motion.a
                      href={projects[selectedProject].liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-teal-500 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 group/btn"
                    >
                      <ExternalLink size={20} className="group-hover/btn:rotate-12 transition-transform duration-300" />
                      <span>View Live</span>
                    </motion.a>
                  )}
                  {projects[selectedProject].githubUrl && (
                    <motion.a
                      href={projects[selectedProject].githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center space-x-2 glass border border-slate-600 text-slate-300 px-6 py-3 rounded-full font-medium hover:text-white hover:border-slate-500 transition-all duration-300 group/btn"
                    >
                      <Github size={20} className="group-hover/btn:rotate-12 transition-transform duration-300" />
                      <span>Source Code</span>
                    </motion.a>
                  )}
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