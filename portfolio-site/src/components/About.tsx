import React from 'react';
import { motion } from 'framer-motion';
import { Server, Cloud, ShieldCheck, Activity } from 'lucide-react';
import { STATS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">About Me</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Senior Cloud & DevOps Engineer specializing in Platform Engineering, SRE, and DevSecOps.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white">
              Platform Engineering & SRE — AWS | Kubernetes | Terraform
            </h3>
            <p className="text-slate-300 leading-relaxed">
              With over 9 years of experience, I design and operate enterprise-grade CI/CD pipelines and Kubernetes platforms. My expertise spans across **AWS, Azure, and GCP**, delivering platform reliability and GitOps workflows.
            </p>
            <p className="text-slate-300 leading-relaxed">
              I specialize in reducing time-to-market by containerizing workloads and automating infrastructure through **Terraform (IaC)**. My goal is to eliminate manual intervention and bridge the gap between development and operations.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="glass p-6 rounded-xl border border-slate-700/50 text-center">
                    <div className="flex justify-center mb-3 text-orange-500"><Icon size={32} /></div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-slate-800 rounded-2xl p-8 border border-slate-700">
              <h4 className="text-xl font-semibold text-white mb-6">Technical Core</h4>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-center gap-3"><Cloud className="text-orange-500" size={20}/> Multi-Cloud Architecture (AWS/Azure)</li>
                <li className="flex items-center gap-3"><Server className="text-orange-500" size={20}/> Kubernetes Orchestration (EKS/AKS/Rancher)</li>
                <li className="flex items-center gap-3"><ShieldCheck className="text-orange-500" size={20}/> DevSecOps & Secrets Management</li>
                <li className="flex items-center gap-3"><Activity className="text-orange-500" size={20}/> Full-Stack Observability (ELK/Prometheus)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;