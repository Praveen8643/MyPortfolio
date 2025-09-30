import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Download, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { useMagneticHover } from '../hooks/useMagneticHover';
import { useParallaxScroll } from '../hooks/useParallaxScroll';

const Hero: React.FC = () => {
  const [storyText, setStoryText] = useState('');
  const [nameText, setNameText] = useState('');
  const [showStory, setShowStory] = useState(false);
  const [showName, setShowName] = useState(false);
  const [isStoryComplete, setIsStoryComplete] = useState(false);
  
  // Magnetic hover refs for CTA buttons
  const ctaMagneticRef = useMagneticHover({ strength: 0.3, range: 50 });
  const resumeMagneticRef = useMagneticHover({ strength: 0.3, range: 50 });
  const scrollMagneticRef = useMagneticHover({ strength: 0.2, range: 40 });
  
  // Parallax scroll effects
  const backgroundParallax = useParallaxScroll({ speed: 0.3, direction: 'up' });
  const foregroundParallax = useParallaxScroll({ speed: 0.1, direction: 'down' });

  const fullStoryText = "Once upon a dataset, there is…";
  const fullNameText = "Ram Vanapalli";

  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Start typing sequence after a short delay
    const startTyping = setTimeout(() => {
      setShowStory(true);
      
      // Type story text
      let storyIndex = 0;
      const storyInterval = setInterval(() => {
        if (storyIndex < fullStoryText.length) {
          setStoryText(fullStoryText.slice(0, storyIndex + 1));
          storyIndex++;
        } else {
          clearInterval(storyInterval);
          setIsStoryComplete(true);
          
          // After story is complete, wait a moment then start typing name
          setTimeout(() => {
            setShowName(true);
            let nameIndex = 0;
            const nameInterval = setInterval(() => {
              if (nameIndex < fullNameText.length) {
                setNameText(fullNameText.slice(0, nameIndex + 1));
                nameIndex++;
              } else {
                clearInterval(nameInterval);
              }
            }, 150); // Slightly slower for dramatic effect
          }, 800);
        }
      }, 80); // Story typing speed
      
      return () => clearInterval(storyInterval);
    }, 1000); // Start after 1 second
    
    return () => clearTimeout(startTyping);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Professional Background Image */}
      <div className="absolute inset-0">
        <motion.div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/images/Inaugural-speech-2.jpg)',
            filter: 'blur(0.5px) brightness(0.6)',
            transform: `scale(1.05) translateY(${backgroundParallax.y}px)`
          }}
        />
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-800/50 to-slate-900/60"></div>
        {/* Subtle animated overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-teal-500/10 animate-pulse"></div>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            transform: `translateY(${foregroundParallax.y * 0.5}px)`
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1.2, 1, 1.2],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            transform: `translateY(${foregroundParallax.y * 0.3}px)`
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-teal-500/10 to-green-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Story Opening */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            {/* Story Text with Typing Effect */}
            {showStory && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-lg md:text-xl text-white/90 drop-shadow-lg font-serif italic mb-1"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {storyText}
                {!isStoryComplete && (
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-cyan-400 ml-1"
                  >
                    |
                  </motion.span>
                )}
              </motion.p>
            )}
            
            {/* Main heading with Typing Effect */}
            {showName && (
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-5xl md:text-7xl font-bold leading-tight -mt-2"
              >
                <span className="block gradient-text drop-shadow-2xl">
                  {nameText}
                  {nameText.length < fullNameText.length && (
                    <motion.span
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-cyan-400 ml-1"
                    >
                      |
                    </motion.span>
                  )}
                </span>
              </motion.h1>
            )}
          </motion.div>

          {/* Subtitle */}
          {nameText === fullNameText && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl md:text-2xl text-white max-w-3xl mx-auto leading-relaxed drop-shadow-xl font-medium"
            >
              {PERSONAL_INFO.title}
            </motion.p>
          )}

          {/* Description */}
          {nameText === fullNameText && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg text-slate-200 max-w-4xl mx-auto leading-relaxed drop-shadow-lg"
            >
              {PERSONAL_INFO.bio}
            </motion.p>
          )}

          {/* CTA Buttons */}
          {nameText === fullNameText && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            >
              <motion.button
                ref={ctaMagneticRef as React.RefObject<HTMLButtonElement>}
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(20, 184, 166, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToAbout}
                className="group bg-gradient-to-r from-cyan-500 to-teal-500 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center space-x-2 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10">Explore My Work</span>
                <ExternalLink size={20} className="group-hover:translate-x-1 group-hover:rotate-12 transition-transform duration-300 relative z-10" />
              </motion.button>

              <motion.a
                ref={resumeMagneticRef as React.RefObject<HTMLAnchorElement>}
                href="/resume.pdf"
                download="Swamy_Sitha_Ram_Vanapalli_Resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group glass border border-cyan-500/50 text-cyan-400 px-8 py-4 rounded-full font-semibold text-lg flex items-center space-x-2 hover:bg-cyan-500/10 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Download size={20} className="group-hover:translate-y-1 group-hover:rotate-12 transition-transform duration-300 relative z-10" />
                <span className="relative z-10">Download Resume</span>
              </motion.a>
            </motion.div>
          )}

          {/* Location */}
          {nameText === fullNameText && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex items-center justify-center space-x-2 text-white pt-4 drop-shadow-lg"
            >
              <span className="bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">📍 {PERSONAL_INFO.location}</span>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      {nameText === fullNameText && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            ref={scrollMagneticRef as React.RefObject<HTMLButtonElement>}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            onClick={scrollToAbout}
            className="text-white hover:text-cyan-400 transition-colors duration-300 bg-black/30 backdrop-blur-sm p-3 rounded-full border border-white/20 hover:border-cyan-400/50 group"
          >
            <ChevronDown size={32} className="group-hover:scale-110 transition-transform duration-300" />
          </motion.button>
        </motion.div>
      )}
    </section>
  );
};

export default Hero;