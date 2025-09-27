import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Zap, Award } from 'lucide-react';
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
            Passionate about turning data into stories that drive business decisions
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Professional Conference Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-lg scale-105 group-hover:scale-110 transition-transform duration-500"></div>
                <motion.img
                  src="/images/Salesforce-conference potriat.jpg"
                  alt="Swamy Sitha Ram Vanapalli at Salesforce Conference"
                  className="relative w-full h-64 object-cover rounded-2xl shadow-2xl border border-purple-500/30 group-hover:border-purple-400/50 transition-all duration-500 conference-photo"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-sm font-medium">Salesforce Conference</p>
                  <p className="text-xs text-slate-300">Professional Development & Networking</p>
                </div>
              </div>
            </motion.div>
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white">
                Data-Driven Problem Solver
              </h3>
              <p className="text-slate-300 leading-relaxed">
                I'm a data storyteller with 3+ years of experience transforming raw datasets into 
                actionable insights, predictive models, and automated reporting pipelines. My passion 
                lies in building scalable solutions that improve efficiency and unlock measurable business value.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Skilled in SQL, Python, Tableau, and Salesforce, I thrive on bridging the gap between 
                business strategy and data-driven decisions. I believe that great analytics isn't just 
                about numbers—it's about understanding the story behind the data and communicating it 
                effectively to drive action.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-white">What I Love About Data</h4>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  <span>Discovering hidden patterns in complex datasets</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  <span>Building automated solutions that save time and reduce errors</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  <span>Creating visualizations that make data accessible to everyone</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  <span>Turning insights into actionable business strategies</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right side - Stats and Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Stats Grid */}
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
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="glass p-6 rounded-xl text-center group hover:neon-glow transition-all duration-300"
                  >
                    <div className="flex justify-center mb-3">
                      <Icon size={32} className="text-cyan-500 group-hover:text-cyan-400 transition-colors duration-300" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>

            {/* Fun Fact */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass p-6 rounded-xl"
            >
              <h4 className="text-lg font-semibold text-white mb-3">💭 Fun Fact</h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                When I'm not analyzing data, I express my highs and lows through poetry, 
                weaving emotions into words to find clarity and inspiration. This creative 
                outlet helps me approach data problems from unique perspectives!
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;