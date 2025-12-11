import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  const skillsData = [
    {
      category: "Analytical & Business Tools",
      skills: ["SQL", "Excel (Pivot Tables, Lookups)", "Power BI", "Tableau", "Data Visualization", "Controls Awareness", "Reporting"]
    },
    {
      category: "Technical Skills",
      skills: ["TypeScript", "Python", "JavaScript", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Git", "REST APIs"]
    }
  ];

  return (
    <Section id="skills" title="My Arsenal" subtitle="Tools & Technologies">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillsData.map((category, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            className="bg-dark p-8 rounded-xl border border-white/5 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gold/10 rounded-full blur-2xl -mr-12 -mt-12 group-hover:bg-gold/20 transition-all duration-500"></div>
            
            <h3 className="text-2xl font-bold text-gold mb-6 border-b border-white/10 pb-4">{category.category}</h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx}
                  className="px-4 py-2 bg-black border border-white/10 rounded-full text-sm text-gray-300 hover:border-gold hover:text-gold transition-colors duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;