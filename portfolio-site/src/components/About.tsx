import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Zap, Award, ArrowRight } from 'lucide-react';
import { STATS } from '../constants';

const About: React.FC = () => {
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
    <section id="about" className="py-20 relative">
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
            About Me
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-300 max-w-3xl mx-auto"
          >
            Business analyst turning messy operational data into dashboards and decisions that stick
          </motion.p>
        </motion.div>

        <div className="space-y-12">
          {/* Top Row: Content and Stats aligned */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left side - Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {/* Hook */}
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-white">
                  Business & Performance Analyst — KPI Reporting & Data Governance 🚀
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  I'm a business analyst with 5 years turning messy operational data into <span className="text-cyan-400 font-semibold">dashboards and decisions that stick</span>. 
                  I've built KPI reporting systems in Tableau and Power BI across finance, operations, and customer analytics—
                  cutting manual reporting by up to <span className="text-green-400 font-mono font-semibold">40%</span> and supporting teams that don't have time to dig through raw data themselves.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  I'm comfortable owning a project from <span className="text-cyan-400 font-semibold">data dictionary to executive presentation</span>. 
                  Whether piloting new KPI modules end-to-end, tightening data pipeline accuracy by <span className="text-green-400 font-mono font-semibold">30%</span>, 
                  or documenting data dictionaries for governance handoffs—I deliver <span className="text-green-400 font-semibold">measurable business impact</span>.
                </p>
              </div>

              {/* What Makes You Unique */}
              <div className="space-y-6">
                <h4 className="text-xl font-semibold text-white">Why I Stand Out</h4>
                <div className="space-y-4">
                  <motion.div
                    whileHover={{ 
                      scale: 1.02, 
                      y: -2,
                      boxShadow: "0 10px 30px rgba(20, 184, 166, 0.1)"
                    }}
                    className="relative group overflow-hidden"
                  >
                    <div 
                      className="relative p-6 rounded-xl transition-all duration-500"
                      style={{
                        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.7) 100%)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(148, 163, 184, 0.1)'
                      }}
                    >
                      {/* Subtle gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Content */}
                      <div className="relative z-10">
                        <div className="flex items-start space-x-4">
                          {/* Icon container */}
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-cyan-500/20 to-teal-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                              <div className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full flex items-center justify-center">
                                <div className="w-3 h-3 bg-white rounded-full"></div>
                              </div>
                            </div>
                          </div>
                          
                          {/* Text content */}
                          <div className="flex-1 space-y-2">
                            <h5 className="text-lg font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-teal-400 group-hover:bg-clip-text transition-all duration-300">
                              Technical + Business Acumen
                            </h5>
                            <p className="text-slate-200 leading-relaxed group-hover:text-white transition-colors duration-300">
                              I understand how technology drives business value. 
                              <span className="font-semibold text-cyan-300">Tightened data pipeline accuracy by <span className="font-mono">30%</span> and cut manual oversight by 40%</span> by rewriting SQL logic and automating workflows—directly impacting the bottom line.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Subtle border glow */}
                      <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-cyan-400/20 transition-all duration-500"></div>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    whileHover={{ 
                      scale: 1.02, 
                      y: -2,
                      boxShadow: "0 10px 30px rgba(20, 184, 166, 0.1)"
                    }}
                    className="relative group overflow-hidden"
                  >
                    <div 
                      className="relative p-6 rounded-xl transition-all duration-500"
                      style={{
                        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.7) 100%)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(148, 163, 184, 0.1)'
                      }}
                    >
                      {/* Subtle gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Content */}
                      <div className="relative z-10">
                        <div className="flex items-start space-x-4">
                          {/* Icon container */}
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                              <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                                <div className="w-3 h-3 bg-white rounded-full"></div>
                              </div>
                            </div>
                          </div>
                          
                          {/* Text content */}
                          <div className="flex-1 space-y-2">
                            <h5 className="text-lg font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
                              Scoping to Production Launch
                            </h5>
                            <p className="text-slate-200 leading-relaxed group-hover:text-white transition-colors duration-300">
                              I pilot new KPI modules end-to-end—from scoping with business users to validating calculations with IT and running user acceptance testing before production launch. 
                              <span className="font-semibold text-purple-300">No handoffs, no gaps, just results.</span>
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Subtle border glow */}
                      <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-purple-400/20 transition-all duration-500"></div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Right side - Enhanced Stats Grid */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Stats Grid with Enhanced Effects */}
              <div className="grid grid-cols-2 gap-6">
                {STATS.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ 
                        scale: 1.05, 
                        y: -8,
                        rotateY: 5,
                        boxShadow: "0 20px 40px rgba(20, 184, 166, 0.15)"
                      }}
                      className="relative glass p-6 rounded-xl text-center group transition-all duration-500 overflow-hidden"
                      style={{
                        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%)',
                        backdropFilter: 'blur(16px)',
                        border: '1px solid rgba(148, 163, 184, 0.1)'
                      }}
                    >
                      {/* Subtle gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Subtle glow effect */}
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                      
                      {/* Content */}
                      <div className="relative z-10">
                        <div className="flex justify-center mb-3">
                          <motion.div
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                          >
                            <Icon size={32} className="text-cyan-500 group-hover:text-cyan-300 transition-colors duration-300" />
                          </motion.div>
                        </div>
                        <div className="text-3xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-teal-400 group-hover:bg-clip-text transition-all duration-300">
                          {stat.value}
                        </div>
                        <div className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                          {stat.label}
                        </div>
                      </div>
                      
                      {/* Subtle border glow */}
                      <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-cyan-400/20 transition-all duration-500"></div>
                    </motion.div>
                  );
                })}
              </div>

              {/* AWS Certification Badge - Positioned under stats grid */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex justify-center lg:justify-end"
              >
                <motion.a
                  href="https://www.credly.com/badges/3d40c86b-a724-4180-9b54-816255b0a8f8"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-3 bg-gradient-to-r from-orange-500 to-yellow-500 px-6 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                  title="View AWS Certification on Credly"
                >
                  <img 
                    src="/images/aws-certified-cloud-practitioner.png" 
                    alt="AWS Certified Cloud Practitioner" 
                    className="w-8 h-8 object-contain"
                  />
                  <span className="text-white font-semibold">AWS Certified Cloud Practitioner</span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Section: CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center space-y-6"
          >
            {/* Actionable CTA */}
            <h4 className="text-2xl font-semibold text-white">Ready to Turn Your Data Into Decisions?</h4>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
              >
                Let's Discuss Your Project
                <ArrowRight size={18} className="ml-2" />
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-8 py-4 glass border border-cyan-500/50 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-500/10 transition-all duration-300"
              >
                See My Projects
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
