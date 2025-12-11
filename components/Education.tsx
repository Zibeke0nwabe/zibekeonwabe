import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';

const Education: React.FC = () => {
  const certifications = [
    "Introduction to Cybersecurity (Cisco)",
    "Introduction to Packet Tracer (Cisco)",
    "Data Analytics Essentials (Cisco)",
    "Introduction to Data Science (Cisco)",
    "Responsive Web Development (FreeCodeCamp)"
  ];

  return (
    <Section id="education" title="Education & Certifications" subtitle="Academic Background">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Education Column */}
        <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <div className="flex items-center mb-8">
                <div className="bg-gold p-3 rounded-full mr-4">
                    <GraduationCap className="w-6 h-6 text-black" />
                </div>
                <h3 className="text-2xl font-bold text-white">Tertiary Qualifications</h3>
            </div>

            <div className="bg-dark p-8 rounded-lg border-l-4 border-gold relative">
                <h4 className="text-xl font-bold text-white mb-2">Bachelor's Degree in ICT</h4>
                <p className="text-gold font-medium mb-1">Durban University of Technology</p>
                <p className="text-gray-500 text-sm">Completed in 2022</p>
                
                <div className="mt-6 border-t border-white/10 pt-4">
                    <h5 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3">Awards & Honors</h5>
                    <ul className="space-y-2">
                         <li className="text-sm text-gray-400">Top Achiever in Physical Sciences (Grade 12)</li>
                         <li className="text-sm text-gray-400">Top Achiever in Mathematics (Grade 12)</li>
                    </ul>
                </div>
            </div>
        </motion.div>

        {/* Certifications Column */}
        <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <div className="flex items-center mb-8">
                <div className="bg-gold p-3 rounded-full mr-4">
                    <Award className="w-6 h-6 text-black" />
                </div>
                <h3 className="text-2xl font-bold text-white">Certifications</h3>
            </div>

            <div className="bg-dark rounded-lg overflow-hidden">
                {certifications.map((cert, index) => (
                    <div 
                        key={index} 
                        className={`p-5 flex items-center border-l-4 border-transparent hover:border-gold hover:bg-white/5 transition-all duration-300 ${index !== certifications.length - 1 ? 'border-b border-white/5' : ''}`}
                    >
                        <span className="w-2 h-2 bg-gold rounded-full mr-4 flex-shrink-0"></span>
                        <span className="text-gray-300 font-medium">{cert}</span>
                    </div>
                ))}
            </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default Education;