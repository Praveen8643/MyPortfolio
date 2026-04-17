import { Server, Cloud, ShieldCheck, Activity, Github, Linkedin, Mail, Cpu, Globe, Database, Terminal } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Praveen Kumar Manne",
  role: "Senior Cloud / DevOps Engineer",
  subtitle: "Platform Engineering | SRE | DevSecOps",
  description: "Self-starting Senior Cloud/DevOps Engineer with 9+ years of experience designing enterprise-grade CI/CD pipelines, Terraform-automated infrastructure, and Kubernetes platforms across AWS, Azure, and GCP.",
  email: "Praveenkumar16684@gmail.com",
  phone: "+1-325-268-1516",
  location: "Chicago, IL — Open to Relocation",
  resumeUrl: "/Praveen_Kumar_Resume.pdf", // Ensure your PDF is named exactly this in the 'public' folder
  profilePic: "/praveen-profile.jpg"      // Ensure your photo is named exactly this in the 'public' folder
};

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const STATS = [
  { label: 'Platform Availability', value: '99.9%+', icon: Activity },
  { label: 'Clusters Managed', value: '20+', icon: Server },
  { label: 'Years Experience', value: '9+', icon: Globe },
  { label: 'Cloud Platforms', value: 'AWS/Azure/GCP', icon: Cloud },
];

export const EXPERIENCES = [
  {
    company: "Abbott Laboratories",
    role: "Senior Cloud Engineer",
    period: "Aug 2024 – Present",
    description: "Architected multi-cloud environments using Kubernetes with Rancher, managing 15+ clusters. Reduced time-to-market by 40% via containerization and standardizing deployment workflows with Jenkins and GitLab CI."
  },
  {
    company: "Goldman Sachs",
    role: "DevOps Engineer",
    period: "Jun 2022 – Jul 2024",
    description: "Led migration of 30+ applications to AWS/Azure in a regulated environment. Managed EKS clusters using Terraform and Helm, reducing environment setup time from 2 days to 2 hours."
  },
  {
    company: "TransUnion",
    role: "AWS DevOps Engineer",
    period: "Jul 2021 – May 2022",
    description: "Orchestrated containerized workloads using Kubernetes and Docker. Led on-premises to Azure migration for business-critical applications including App Services and VNets."
  }
];

export const SKILLS = [
  { category: "Cloud", items: ["AWS (EKS, Lambda, S3)", "Azure (AKS, DevOps)", "GCP (GKE)"], icon: Cloud },
  { category: "IaC & Automation", items: ["Terraform (SME)", "Ansible", "CloudFormation", "Helm"], icon: Cpu },
  { category: "CI/CD & DevSecOps", items: ["Jenkins", "ArgoCD", "GitLab CI", "GitHub Actions"], icon: Terminal },
  { category: "Observability", items: ["Prometheus", "Grafana", "ELK Stack", "Splunk"], icon: ShieldCheck },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "DynamoDB", "Redshift"], icon: Database }
];

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/in/praveen-kumar-94a963229', color: 'hover:text-blue-400' },
  { name: 'GitHub', icon: Github, url: 'https://github.com/', color: 'hover:text-gray-300' },
  { name: 'Email', icon: Mail, url: 'mailto:Praveenkumar16684@gmail.com', color: 'hover:text-cyan-400' }
];