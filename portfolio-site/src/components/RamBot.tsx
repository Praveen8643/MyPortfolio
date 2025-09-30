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

  // RamBot's Knowledge Base - Comprehensive and Conversational
  const knowledgeBase: KnowledgeBase = {
    'retail flow': {
      responses: [
        "Ah, RetailFlow! This was one of my favorite projects. I built a Python-based automation pipeline that completely transformed how sales data was processed. Instead of spending hours manually cleaning and formatting data, the system now handles everything automatically.",
        "RetailFlow is essentially a smart data pipeline that takes messy sales data and turns it into clean, actionable insights. I used Python with Pandas and NumPy to build modular scripts that can handle different data formats and quality issues.",
        "The coolest part about RetailFlow is how it reduced manual work by 40%. I created automated data cleaning routines that identify and fix common issues like missing values, duplicate records, and formatting inconsistencies."
      ],
      context: 'automated sales data cleaning and reporting pipeline',
      skills: ['Python', 'Pandas', 'NumPy', 'SQL', 'Testing'],
      tools: ['Data Pipeline', 'Automation', 'Quality Assurance'],
      metrics: ['40% reduction in manual effort', 'Improved data accuracy', 'Faster reporting cycles']
    },
    'border crossing dashboard': {
      responses: [
        "The Border Crossing Dashboard was a game-changer for understanding transportation patterns! I built this interactive Tableau dashboard that lets users explore geospatial data between U.S. borders with Canada and Mexico.",
        "This project was all about making complex border crossing data accessible. Instead of static reports, I created drill-down capabilities that show seasonal trends, peak crossing times, and regional patterns.",
        "What makes this dashboard special is its geospatial visualization. Users can click on different border points to see detailed crossing statistics, and the data updates dynamically based on their selections."
      ],
      context: 'interactive geospatial analysis of border crossing data',
      skills: ['Tableau', 'SQL', 'Data Visualization', 'Geospatial Analysis'],
      tools: ['Dashboard', 'Interactive Analytics', 'Trend Analysis'],
      metrics: ['Interactive drill-downs', 'Seasonal trend analysis', 'Real-time data exploration']
    },
    'alchemy visual editor': {
      responses: [
        "Alchemy Visual Editor is my most ambitious project! I architected a 2D/3D hybrid design editor that rivals professional tools like Illustrator and Figma. The real-time collaboration feature was particularly challenging to implement.",
        "This editor combines the best of both 2D and 3D design worlds. Users can create flat designs and then add depth and perspective, all while collaborating in real-time with team members.",
        "The export engine was a technical masterpiece - it can generate high-quality PNG and PDF files at 300 DPI, which is professional print quality. I built this using Next.js and Three.js for the 3D rendering."
      ],
      context: '2D/3D hybrid design editor with real-time collaboration',
      skills: ['Next.js', 'TypeScript', 'Three.js', 'Y.js', 'WebSockets'],
      tools: ['Design Editor', 'Real-time Collaboration', 'Export Engine'],
      metrics: ['300 DPI export quality', 'Real-time collaboration', 'Professional-grade design tools']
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
        "I've been working in data analytics for over 3 years, starting as an intern at TCS and now as a Business Data Analyst at AdMagic Inc. Each role has taught me something valuable about turning data into business insights.",
        "My journey began with learning the fundamentals of data analysis, then progressed to building complex dashboards and automation systems. I've worked with everything from Excel to advanced cloud platforms.",
        "What I love most about data analytics is the problem-solving aspect. Every project presents unique challenges, and I enjoy finding creative solutions that deliver measurable business value."
      ],
      context: 'professional journey in data analytics and business intelligence',
      skills: ['Data Analysis', 'Business Intelligence', 'Problem Solving'],
      tools: ['Analytics Tools', 'Business Process', 'Strategic Thinking'],
      metrics: ['3+ years experience', 'Multiple successful projects', 'Continuous learning and growth']
    },
    'education': {
      responses: [
        "I'm currently pursuing my M.S. in Business Analytics at Southern New Hampshire University with a 3.97 GPA. My undergraduate degree is in Civil Engineering from SRKR Engineering College.",
        "My educational background gives me a unique perspective on data analysis. The engineering foundation taught me systematic problem-solving, while the business analytics program focuses on practical applications.",
        "I chose to transition from engineering to data analytics because I was fascinated by how data can drive business decisions. The combination of technical skills and business understanding is what makes me effective."
      ],
      context: 'academic background and continuous learning',
      skills: ['Business Analytics', 'Engineering', 'Problem Solving'],
      tools: ['Academic Research', 'Critical Thinking', 'Analytical Skills'],
      metrics: ['3.97 GPA', 'M.S. in Business Analytics', 'Engineering foundation']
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
        addMessage("Hello! I'm RamBot, your Actionable Insights Engine. I can tell you about Ram's projects, technical skills, and experience in data analytics. What would you like to know?", false);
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
      return "I've been working in data analytics for over 3 years, starting as an intern at TCS and now as a Business Data Analyst at AdMagic Inc. Each role has taught me something valuable about turning data into business insights. What I love most is the problem-solving aspect - every project presents unique challenges, and I enjoy finding creative solutions that deliver measurable business value.";
    }

    if (lowerQuery.includes('skills') || lowerQuery.includes('technologies') || lowerQuery.includes('expertise')) {
      return "My technical stack is pretty diverse! I'm strongest in Python and SQL for data processing, Tableau for visualization, and Salesforce for business automation. I've also worked with AWS for cloud computing and various ML libraries for predictive modeling. The key is knowing when to use each tool for maximum impact.";
    }

    if (lowerQuery.includes('projects') || lowerQuery.includes('work') || lowerQuery.includes('portfolio')) {
      return "I've worked on some really interesting projects! There's RetailFlow, which automated sales data processing and reduced manual work by 40%. Then there's the Border Crossing Dashboard that makes complex geospatial data interactive. And Alchemy Visual Editor, which is probably my most ambitious project - a 2D/3D design editor with real-time collaboration. Each one taught me something different about building scalable solutions.";
    }

    if (lowerQuery.includes('education') || lowerQuery.includes('degree') || lowerQuery.includes('university')) {
      return "I'm currently pursuing my M.S. in Business Analytics at Southern New Hampshire University with a 3.97 GPA. My undergraduate degree is in Civil Engineering from SRKR Engineering College. The engineering foundation taught me systematic problem-solving, while the business analytics program focuses on practical applications. I chose to transition because I was fascinated by how data can drive business decisions.";
    }

    if (lowerQuery.includes('certification') || lowerQuery.includes('certified')) {
      return "I'm AWS Certified Cloud Practitioner, which has been really valuable for understanding cloud architecture and scalable data solutions. I've also completed several SQL and data analysis certifications that have helped me stay current with best practices in the field.";
    }

    if (lowerQuery.includes('location') || lowerQuery.includes('where') || lowerQuery.includes('based')) {
      return "I'm currently based in Boston, MA, but I'm open to relocating for the right opportunity. I've worked with teams across different time zones and understand the importance of clear communication in remote work environments.";
    }

    if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('reach')) {
      return "You can reach me at swamysitharam.vanapalli@snhu.edu or give me a call at +1 (603) 512-2174. I'm always excited to discuss new opportunities and how I can help solve data challenges!";
    }

    if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) {
      return "Hello! I'm RamBot, your Actionable Insights Engine. I'm here to help you understand Ram's technical expertise and projects. Feel free to ask me about specific technologies, projects, or his experience in data analytics!";
    }

    if (lowerQuery.includes('help') || lowerQuery.includes('what can you do')) {
      return "I can tell you about Ram's projects, technical skills, work experience, and educational background. Try asking me about specific technologies like Python, SQL, Tableau, or projects like RetailFlow or the Border Crossing Dashboard. I can explain things in simple terms while highlighting the technical details!";
    }

    // Default conversational response
    return "That's an interesting question! I can help you understand Ram's technical background and projects. Try asking me about specific technologies, projects, or his experience. For example, you could ask about Python, Tableau, Salesforce, or any of his projects like RetailFlow or the Border Crossing Dashboard. What would you like to know more about?";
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
