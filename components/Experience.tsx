import React, { useRef } from 'react';
import Section from './Section';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, ExternalLink, ChevronRight, ChevronLeft } from 'lucide-react';
import { ExperienceItem } from '../types';

const experienceData: ExperienceItem[] = [
  {
    id: '0',
    role: 'JobFinder AI – Next-Gen Recruitment Platform',
    company: 'Project',
    period: 'Dec 2025 - Present',
    location: 'Remote',
    link: '#', 
    points: [
      "Tech Stack: React (TypeScript), Node.js, Express, MongoDB, Google Gemini API, Tailwind CSS.",
      "Developed a comprehensive recruitment platform featuring role-based dashboards for recruiters and candidates, facilitating the entire hiring lifecycle.",
      "Integrated Google Gemini Multimodal API to power 'Warren,' an autonomous AI recruiter capable of conducting real-time technical interviews via text, voice, and video.",
      "Implemented complex WebRTC and AudioContext logic to mix, stream, and record dual-channel audio (AI + User) for synchronized interview playback.",
      "Built a smart matching engine that analyzes resumes (PDF) against job requirements to generate compatibility scores.",
      "Engineered a production-ready backend with JWT authentication, email notifications (Nodemailer), and MongoDB."
    ]
  },
  {
    id: '1',
    role: 'Junior Web Developer (Contract)',
    company: 'Ekhaya Smart Scholars',
    period: 'Aug 2025 – Dec 2025',
    location: 'Remote',
    link: 'https://ekhayasmartscholars.co.za/',
    points: [
      "Led the end-to-end development of a full-stack online application system following client instructions.",
      "Built secure login & registration with Node.js, Express, MongoDB, JWT authentication.",
      "Integrated NodeMailer for automated email notifications and a subscriber feature.",
      "Delivered a fully responsive UI using Tailwind CSS and handled hosting on Render.",
      "Managed domain registration and setup with HostAfrica."
    ]
  },
  {
    id: '2',
    role: 'Full Stack Developer (Independent Project)',
    company: 'Agent Trainer',
    period: 'Mar 2025 – June 2025',
    location: 'Durban',
    link: 'https://agenttrainer.onrender.com/',
    points: [
      "Designed a call center training tool to address new agent risks: escalations, compliance gaps, and complaints.",
      "Introduced AI-powered evaluations and time-tracking for adherence monitoring.",
      "Demonstrated potential savings on retraining costs and compensation payouts.",
      "Recognized internally as a Change Maker; presented solution to CEO and senior leadership."
    ]
  },
  {
    id: '3',
    role: 'Full Stack Developer',
    company: 'Esgela Online Applications (Part 1)',
    period: 'Dec 2024',
    location: 'Port St Johns',
    link: 'https://esgela.onrender.com/',
    points: [
      "Developed a student application management system enabling learners to submit forms online.",
      "Built with Node.js, Express, MongoDB, Tailwind CSS, JWT.",
      "Integrated admin dashboard and automated email notifications to streamline the process."
    ]
  }
];

const Experience: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <Section id="experience" title="Work Experience" subtitle="My Journey" className="bg-dark overflow-hidden">
      <div className="relative">
        {/* Scroll Buttons */}
        <div className="absolute -top-16 right-0 flex gap-2">
            <button 
                onClick={() => scroll('left')}
                className="p-2 rounded-full border border-white/10 hover:bg-gold hover:text-black hover:border-gold transition-colors text-white"
            >
                <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
                onClick={() => scroll('right')}
                className="p-2 rounded-full border border-white/10 hover:bg-gold hover:text-black hover:border-gold transition-colors text-white"
            >
                <ChevronRight className="w-5 h-5" />
            </button>
        </div>

        {/* Horizontal Scroll Container */}
        <div 
            ref={scrollRef}
            className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {experienceData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex-shrink-0 w-full md:w-[450px] lg:w-[500px] flex flex-col bg-black rounded-xl overflow-hidden border border-white/5 hover:border-gold transition-colors duration-300 group snap-center"
            >
              <div className="relative h-48 overflow-hidden bg-gray-900">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
                  {/* Abstract Pattern background since we don't have real images */}
                  <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
                  
                  <div className="absolute bottom-4 left-6 right-6 z-20">
                       <span className="inline-block px-3 py-1 bg-gold text-black text-xs font-bold uppercase tracking-wider mb-2 rounded-full">
                          {item.period}
                       </span>
                       <h3 className="font-bold text-white text-xl leading-tight">{item.role}</h3>
                  </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center text-gray-400 text-sm mb-4 border-b border-white/10 pb-4">
                  <Briefcase className="w-4 h-4 mr-2 text-gold" />
                  <span className="font-semibold text-white mr-2">{item.company}</span>
                  <span className="text-xs px-2 py-0.5 bg-zinc-800 rounded-full">{item.location}</span>
                </div>
                
                <ul className="space-y-3 mb-6 flex-1 custom-scrollbar overflow-y-auto max-h-[300px] pr-2">
                  {item.points.map((point, i) => (
                      <li key={i} className="text-gray-400 text-sm flex items-start leading-relaxed">
                          <span className="text-gold mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-gold flex-shrink-0"></span>
                          {point}
                      </li>
                  ))}
                </ul>

                {item.link && (
                   <a 
                     href={item.link}
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="mt-auto w-full py-3 flex items-center justify-center bg-zinc-900 border border-white/10 text-sm uppercase tracking-wider font-semibold text-white hover:bg-gold hover:text-black hover:border-gold transition-all rounded-lg group/btn"
                   >
                      Visit Website
                      <ExternalLink className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                   </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Experience;