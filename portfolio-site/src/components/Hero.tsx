import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../constants';
import { Download, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 text-left"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Hi, I'm <span className="text-orange-500">{PERSONAL_INFO.name}</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-slate-300 mb-6">
            {PERSONAL_INFO.role}
          </h2>
          <p className="text-xl text-slate-400 mb-8 max-w-2xl leading-relaxed">
            {PERSONAL_INFO.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="/Praveen_Kumar_Resume.pdf" target="_blank" className="flex items-center gap-2 px-8 py-4 bg-orange-600 text-white font-bold rounded-lg hover:bg-orange-700 transition shadow-lg shadow-orange-500/20">
              <Download size={20} /> Download Resume
            </a>
            <a href="#contact" className="flex items-center gap-2 px-8 py-4 border border-slate-700 text-white font-bold rounded-lg hover:bg-slate-800 transition">
              <Mail size={20} /> Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative"
        >
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-orange-500 overflow-hidden shadow-2xl shadow-orange-500/40">
            {/* THIS IS THE IMAGE SOURCE */}
            <img 
              src="/praveen-profile.jpg" 
              alt="Praveen Kumar Manne"
              className="w-full h-full object-cover"
              onError={(e) => {
                console.error("Image failed to load at /praveen-profile.jpg");
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;