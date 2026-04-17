import React from 'react';
import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-white mb-12 text-center text-orange-500">Professional Journey</h2>
        <div className="space-y-8">
          {EXPERIENCES.map((exp, index) => (
            <div key={index} className="bg-slate-800 p-8 rounded-2xl border border-slate-700 flex gap-6">
              <div className="bg-orange-500/10 p-3 rounded-lg h-fit text-orange-500">
                <Briefcase size={24} />
              </div>
              <div>
                <span className="text-orange-500 font-medium">{exp.period}</span>
                <h3 className="text-2xl font-bold text-white mt-1">{exp.role}</h3>
                <h4 className="text-xl text-slate-400 mb-4">{exp.company}</h4>
                <p className="text-slate-300 leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;