import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, X, BarChart3, TrendingUp, Zap, Database, Code } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface KnowledgeBase {
  [key: string]: {
    responses: string[];
    context: string;
    skills: string[];
    tools: string[];
    metrics: string[];
  };
}

const RamBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [pipelineProgress, setPipelineProgress] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // RamBot's Knowledge Base - Comprehensive and Conversational (aligned with resume)
  const knowledgeBase: KnowledgeBase = {
    'salesforce crm': {
      responses: [
        "I audited a Salesforce reporting environment and uncovered 12 misaligned fields and 3 broken pipeline stages causing teams to work off bad numbers. I rebuilt the data model, rewrote SOQL queries, and consolidated 7 legacy reports into one clean dashboard suite. Documented the full data flow as a governance handoff artifact.",
        "The Salesforce CRM Performance Audit was a critical project. I identified data integrity issues that were costing the organization credibility. After rebuilding the data model and SOQL queries, the team now has a single source of truth.",
        "This project taught me a lot about data governance. I documented the full data flow for handoff, making it easier for new analysts to onboard and for teams to trust their numbers."
      ],
      context: 'Salesforce reporting audit, data model rebuild, and governance documentation',
      skills: ['Salesforce', 'SOQL', 'Power BI', 'Data Governance'],
      tools: ['Data Audit', 'KPI Dashboarding', 'Governance Handoff'],
      metrics: ['12 misaligned fields fixed', '7 reports consolidated', 'Full data flow documented']
    },
    'geospatial operations dashboard': {
      responses: [
        "I built an interactive Tableau dashboard analyzing seasonal border-crossing and regional movement patterns used by leadership for operational forecasting and resource allocation decisions.",
        "This geospatial dashboard lets leadership explore complex border-crossing data with drill-down capabilities. Instead of static reports, users can see seasonal trends, peak crossing times, and regional patterns.",
        "The dashboard directly supports operational decision-making—helping leadership plan staffing, inventory, and resource allocation based on seasonal patterns and regional movement data."
      ],
      context: 'interactive geospatial Tableau dashboard for operational forecasting',
      skills: ['Tableau', 'SQL', 'Data Visualization', 'Geospatial Analysis'],
      tools: ['Dashboard', 'Operational Analytics', 'Trend Analysis'],
      metrics: ['Seasonal trend analysis', 'Resource allocation support', 'Leadership decision-making']
    },
    'multi-site reporting platform': {
      responses: [
        "I designed a multi-tenant data platform with role-based access, admin approval workflows, and shared business-logic modules supporting KPI reporting across multiple regional operations under one scalable architecture.",
        "This platform enables KPI reporting across multiple regional sites without duplicating logic. Role-based access and admin approval workflows ensure data governance while shared modules reduce maintenance overhead.",
        "The multi-tenant architecture was key—one platform, multiple regional sites, centralized control. Admin approval workflows and role-based access keep data quality high across operations."
      ],
      context: 'multi-tenant KPI reporting platform with RBAC and approval workflows',
      skills: ['Multi-Tenant Architecture', 'Role-Based Access', 'KPI Reporting'],
      tools: ['Data Platform', 'Workflow Automation', 'Governance'],
      metrics: ['Multiple regional sites', 'Centralized business logic', 'Role-based access']
    },
    'apex': {
      responses: [
        "Apex is Salesforce's programming language, and I've used it extensively to automate data processes. I built automated triggers that monitor data quality and send alerts when issues are detected.",
        "My Apex work focuses on data stewardship - creating automated processes that maintain data integrity. I've written triggers that validate data entry, clean up duplicates, and ensure consistency across records.",
        "The automation I built with Apex reduced manual oversight by 40%. Instead of manually checking data quality, the system now automatically identifies and flags potential issues for review."
      ],
      context: 'Salesforce automation and data stewardship',
      skills: ['Apex', 'Salesforce', 'SOQL', 'Data Integration'],
      tools: ['Automation', 'Data Quality', 'Salesforce Development'],
      metrics: ['40% reduction in manual oversight', 'Automated data validation', 'Improved data consistency']
    },
    'power bi': {
      responses: [
        "Power BI is central to my current role! I own and maintain executive KPI dashboards in Power BI, pulling from Salesforce CRM and third-party data sources to give leadership a single source of truth on company performance.",
        "I've built Power BI dashboards that reduced weekly reporting prep from ~8 hours to under 2. I pilot new KPI modules end-to-end—from scoping with business users to validating calculations with IT and running UAT before production launch.",
        "Power BI combined with strong data governance lets me deliver dashboards that teams actually trust. I document data dictionaries and maintain system flow maps as part of ongoing governance efforts."
      ],
      context: 'executive KPI dashboards and BI reporting',
      skills: ['Power BI', 'KPI Development', 'Salesforce', 'Data Governance'],
      tools: ['Dashboard', 'Executive Reporting', 'Data Integration'],
      metrics: ['Single source of truth', '8 hrs → 2 hrs reporting prep', 'UAT before production']
    },
    'tableau': {
      responses: [
        "Tableau is my go-to tool for creating interactive dashboards! I've built over 20 dashboards that transform complex data into visual stories that business users can easily understand.",
        "My Tableau expertise spans from basic visualizations to advanced analytics. I love creating dashboards that allow users to explore data dynamically, with filters, parameters, and calculated fields.",
        "One of my favorite Tableau projects involved building risk analysis dashboards that reduced manual reporting by 30%. The dashboards automatically update with new data and provide real-time insights."
      ],
      context: 'interactive data visualization and business intelligence',
      skills: ['Tableau', 'Data Visualization', 'Dashboard Design'],
      tools: ['Business Intelligence', 'Visual Analytics', 'Reporting'],
      metrics: ['30% reduction in manual reporting', '20+ dashboards built', 'Real-time data updates']
    },
    'python': {
      responses: [
        "Python is my primary programming language for data analysis! I use it for everything from data cleaning and analysis to building machine learning models and automation scripts.",
        "My Python work spans across multiple libraries - Pandas for data manipulation, NumPy for numerical computing, and various ML libraries for predictive modeling. I've built scalable data pipelines that process large datasets efficiently.",
        "I've used Python to improve data processing speed by 30% through optimization techniques like vectorization, parallel processing, and efficient data structures. It's incredibly versatile for data science work."
      ],
      context: 'data analysis, automation, and machine learning',
      skills: ['Python', 'Pandas', 'NumPy', 'Data Analysis', 'Machine Learning'],
      tools: ['Data Processing', 'Automation', 'Analytics', 'ML Models'],
      metrics: ['30% improvement in processing speed', 'Scalable data pipelines', 'Automated analysis workflows']
    },
    'sql': {
      responses: [
        "SQL is the foundation of all my data work! I've optimized complex queries that process millions of records efficiently, and I've designed database schemas that support high-performance analytics.",
        "My SQL expertise includes advanced techniques like window functions, CTEs, and query optimization. I've written queries that reduced processing time by 50% through proper indexing and query structure.",
        "I've enhanced data quality by 30% through SQL-based data validation rules and automated data cleaning processes. SQL is essential for maintaining data integrity in large-scale systems."
      ],
      context: 'database design, query optimization, and data modeling',
      skills: ['SQL', 'Database Design', 'Query Optimization', 'Data Modeling'],
      tools: ['Database Management', 'Performance Tuning', 'Data Validation'],
      metrics: ['30% improvement in data quality', '50% faster query performance', 'Optimized database schemas']
    },
    'salesforce': {
      responses: [
        "Salesforce is where I've spent a lot of time building automated business processes! I've worked extensively with Salesforce Lightning, creating custom objects, workflows, and automated reporting systems.",
        "My Salesforce work focuses on data integration and automation. I've built processes that automatically sync data between Salesforce and other systems, reducing manual data entry and improving accuracy.",
        "I've improved Salesforce performance by optimizing data queries and building efficient automation workflows. The platform is incredibly powerful for business process automation."
      ],
      context: 'CRM automation, data integration, and business processes',
      skills: ['Salesforce', 'Lightning', 'Apex', 'SOQL', 'Data Integration'],
      tools: ['CRM Automation', 'Business Process', 'Data Sync'],
      metrics: ['Improved system performance', 'Automated business processes', 'Enhanced data integration']
    },
    'aws': {
      responses: [
        "AWS is my cloud platform of choice! I've worked with S3 for data storage, RDS for database management, and Lambda for serverless computing. I'm AWS Certified Cloud Practitioner.",
        "My AWS experience includes building scalable data pipelines that can handle large volumes of data. I've used S3 for data lake storage and RDS for managed database services.",
        "I've leveraged AWS services to build cost-effective, scalable solutions. The cloud platform allows me to process large datasets without worrying about infrastructure management."
      ],
      context: 'cloud computing, data storage, and scalable infrastructure',
      skills: ['AWS', 'S3', 'RDS', 'Lambda', 'Cloud Architecture'],
      tools: ['Cloud Computing', 'Data Storage', 'Serverless Computing'],
      metrics: ['AWS Certified', 'Scalable cloud solutions', 'Cost-effective infrastructure']
    },
    'experience': {
      responses: [
        "I've been working in business analytics for 5 years, starting as a Data Analyst Intern at TCS and now as Performance & BI Analyst at AdMagic Inc. Each role taught me how to turn messy operational data into dashboards and decisions that stick.",
        "My journey: Data Analyst Intern at TCS → Jr. Data Analyst at TCS → Operations & Performance Analyst at Amusement Park Investment LLC → Performance & BI Analyst at AdMagic Inc. I've built KPI reporting systems in Tableau and Power BI, cutting manual reporting by up to 40%.",
        "What I love most is owning a project from data dictionary to executive presentation. I pilot new KPI modules end-to-end—scoping with business users, validating with IT, and running UAT before production launch."
      ],
      context: 'professional journey in business analytics and BI',
      skills: ['Power BI', 'Tableau', 'KPI Development', 'Data Governance'],
      tools: ['BI Dashboarding', 'Operations Analytics', 'Strategic Thinking'],
      metrics: ['5 years experience', '40% manual reporting cut', '30% data pipeline accuracy improvement']
    },
    'education': {
      responses: [
        "I earned my M.S. in Business Analytics from Southern New Hampshire University with a 4.0 GPA (Dec 2024). I received the Charles and Barbara Bickford International Scholarship and Graduate Award for Academic Excellence.",
        "My undergraduate degree is a B.Tech in Computer Science & Engineering from SRKR Engineering College with a 3.85 GPA (Aug 2021). I also received the State Government Merit Scholarship.",
        "The combination of Computer Science and Business Analytics gives me a strong technical foundation and the business acumen to translate data into decisions that leadership can act on."
      ],
      context: 'academic background in CS and business analytics',
      skills: ['Business Analytics', 'Computer Science', 'Problem Solving'],
      tools: ['Academic Research', 'Critical Thinking', 'Analytical Skills'],
      metrics: ['M.S. GPA 4.0', 'B.Tech GPA 3.85', 'International Scholarship recipient']
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial greeting
      setTimeout(() => {
        addMessage("Hello! I'm RamBot, your Actionable Insights Engine. I can tell you about Ram's projects, BI & analytics skills, and experience in business performance analysis. What would you like to know?", false);
      }, 500);
    }
  }, [isOpen]);

  const addMessage = (text: string, isUser: boolean) => {
    const newMessage: Message = {
      id: Date.now(),
      text,
      isUser,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const processQuery = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    // Find matching knowledge base entry
    const match = Object.keys(knowledgeBase).find(key => 
      lowerQuery.includes(key) || key.includes(lowerQuery)
    );

    if (match) {
      const data = knowledgeBase[match];
      // Randomly select one of the responses for variety
      const randomResponse = data.responses[Math.floor(Math.random() * data.responses.length)];
      return randomResponse;
    }

    // Handle specific question types with conversational responses
    if (lowerQuery.includes('experience') || lowerQuery.includes('background') || lowerQuery.includes('career')) {
      return "I've been in business analytics for 5 years: Data Analyst Intern at TCS → Jr. Data Analyst at TCS → Operations & Performance Analyst at Amusement Park Investment LLC → Performance & BI Analyst at AdMagic Inc. I've built KPI reporting systems in Tableau and Power BI, cutting manual reporting by up to 40%. I pilot new KPI modules end-to-end—from scoping to UAT to production launch.";
    }

    if (lowerQuery.includes('skills') || lowerQuery.includes('technologies') || lowerQuery.includes('expertise')) {
      return "My stack: BI & Visualization (Tableau, Power BI, KPI Development), Analysis (Root Cause, Operational, Productivity, Forecasting, A/B Testing, FP&A), Data (SQL, Python, Advanced Excel, ETL, Data Governance), Platforms (Salesforce, Snowflake, AWS, MySQL, PostgreSQL, GitHub). Certifications: AWS Cloud Practitioner, Succeed in the Age of AI, Advanced Data Analysis.";
    }

    if (lowerQuery.includes('projects') || lowerQuery.includes('work') || lowerQuery.includes('portfolio')) {
      return "I've worked on three standout projects: (1) Salesforce CRM Performance Audit—audited reporting, fixed 12 misaligned fields, consolidated 7 legacy reports into one dashboard suite, documented data flow for governance. (2) Geospatial Operations Dashboard—interactive Tableau for border-crossing and regional patterns. (3) Multi-Site Reporting Platform—multi-tenant data platform with role-based access and KPI reporting across regions.";
    }

    if (lowerQuery.includes('education') || lowerQuery.includes('degree') || lowerQuery.includes('university')) {
      return "M.S. Business Analytics from Southern New Hampshire University, GPA 4.0 (Dec 2024)—Charles and Barbara Bickford International Scholarship, Graduate Award for Academic Excellence. B.Tech Computer Science & Engineering from SRKR Engineering College, GPA 3.85 (Aug 2021)—State Government Merit Scholarship.";
    }

    if (lowerQuery.includes('certification') || lowerQuery.includes('certified')) {
      return "I'm AWS Certified Cloud Practitioner. I've also completed Succeed in the Age of AI (Udemy) and Advanced Data Analysis (Udemy)—these help me stay current with cloud architecture and data analysis best practices.";
    }

    if (lowerQuery.includes('location') || lowerQuery.includes('where') || lowerQuery.includes('based')) {
      return "I'm based in Boston, MA, and open to relocating to Anaheim, CA. I've worked remotely with teams across time zones and understand clear communication is key.";
    }

    if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('reach')) {
      return "Reach me at ramvanapalli7@gmail.com or (603) 512-2174. I'm always excited to discuss opportunities and how I can help turn your operational data into decisions that stick!";
    }

    if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) {
      return "Hello! I'm RamBot, your Actionable Insights Engine. I can tell you about Ram's projects, BI & analytics skills, and experience in business performance analysis. What would you like to know?";
    }

    if (lowerQuery.includes('help') || lowerQuery.includes('what can you do')) {
      return "I can tell you about Ram's projects (Salesforce CRM Audit, Geospatial Dashboard, Multi-Site Platform), technical skills (Power BI, Tableau, SQL, Python, AWS), work experience, and education. Try asking about specific technologies or projects!";
    }

    // Default conversational response
    return "I can help with Ram's projects, skills, experience, and education. Try asking about Power BI, Tableau, Salesforce, the Geospatial Dashboard, or the Salesforce CRM audit. What would you like to know more about?";
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    addMessage(userMessage, true);
    setInputValue('');
    setIsTyping(true);

    // Simulate data pipeline processing animation
    setPipelineProgress(0);
    const interval = setInterval(() => {
      setPipelineProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 100);

    // Process query after animation
    setTimeout(() => {
      const response = processQuery(userMessage);
      addMessage(response, false);
      setIsTyping(false);
      setPipelineProgress(0);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* RamBot Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-cyan-500 to-teal-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            "0 0 20px rgba(20, 184, 166, 0.3)",
            "0 0 30px rgba(20, 184, 166, 0.5)",
            "0 0 20px rgba(20, 184, 166, 0.3)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Bot size={24} className="group-hover:rotate-12 transition-transform duration-300" />
      </motion.button>

      {/* RamBot Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-6 w-80 h-96 bg-slate-900/95 backdrop-blur-md border border-slate-700 rounded-xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-cyan-500 to-teal-500 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">RamBot</h3>
                  <p className="text-cyan-100 text-xs">Actionable Insights Engine</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-cyan-200 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.isUser
                        ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white'
                        : 'bg-slate-800 text-slate-200'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator with Data Pipeline Animation */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-slate-800 p-3 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-slate-400 text-xs">Processing...</span>
                    </div>
                    
                    {/* Data Pipeline Progress Bar */}
                    <div className="mt-2 w-full bg-slate-700 rounded-full h-1">
                      <motion.div
                        className="bg-gradient-to-r from-cyan-500 to-teal-500 h-1 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${pipelineProgress}%` }}
                        transition={{ duration: 0.1 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-slate-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about projects, skills, or metrics..."
                  className="flex-1 bg-slate-800 text-slate-200 px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  disabled={isTyping}
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isTyping}
                  className="bg-gradient-to-r from-cyan-500 to-teal-500 text-white p-2 rounded-lg hover:opacity-80 disabled:opacity-50 transition-opacity"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default RamBot;
