import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { Database, TrendingUp, Code2 } from 'lucide-react';

const About: React.FC = () => {
  const cards = [
    {
      icon: <Database className="w-8 h-8 text-gold" />,
      title: "Data & Databases",
      desc: "Skilled in MongoDB, SQL, Excel, Power BI, and Tableau to drive data-backed decisions."
    },
    {
      icon: <Code2 className="w-8 h-8 text-gold" />,
      title: "Full Stack Dev",
      desc: "Hands-on experience building full-stack systems with React, Node.js, and MongoDB."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-gold" />,
      title: "Process Improvement",
      desc: "Recognized as a Change Maker for designing AI-driven platforms improving efficiency."
    }
  ];

  return (
    <Section id="about" title="About Me" subtitle="Who I Am" className="bg-dark">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-4 text-white">ICT Graduate & recognized Change Maker</h3>
          <p className="text-gray-400 mb-6 leading-relaxed">
            I am an ICT graduate with a strong foundation in data analysis, software development, and process improvement. 
            I possess hands-on experience building full-stack systems that solve real business problems.
          </p>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Recognized at CCI as a <span className="text-gold font-semibold">Change Maker</span> for designing Agent Trainer, 
            an AI-driven platform that improves training, reduces complaints, and strengthens compliance. 
            I am passionate about bridging technology and analytics to support better decision-making and operational efficiency.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <div className="bg-black p-4 border-l-4 border-gold rounded-r-lg">
              <span className="block text-3xl font-bold text-white mb-1">1+</span>
              <span className="text-sm text-gray-400 uppercase tracking-wider">Years Experience</span>
            </div>
            <div className="bg-black p-4 border-l-4 border-gold rounded-r-lg">
              <span className="block text-3xl font-bold text-white mb-1">3+</span>
              <span className="text-sm text-gray-400 uppercase tracking-wider">Major Certifications</span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-black p-6 rounded-xl shadow-lg border border-white/5 hover:border-gold/30 transition-all duration-300 group"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-dark p-3 rounded-full group-hover:bg-gold/10 transition-colors">
                  {card.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">{card.title}</h4>
                  <p className="text-gray-400 text-sm">{card.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default About;