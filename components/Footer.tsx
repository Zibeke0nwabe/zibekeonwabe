import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Globe, ChevronRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/10 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <a href="#home" className="text-3xl font-bold uppercase tracking-wider text-white block">
              Onwabe<span className="text-gold">.</span>
            </a>
            <p className="text-sm leading-relaxed">
              ICT Graduate & Developer passionate about bridging technology and analytics. 
              Building full-stack systems that solve real business problems.
            </p>
            
            <div className="pt-4">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Associated With</p>
              {/* Esgela "Logo" Representation */}
              <div className="inline-flex items-center bg-white px-4 py-2 rounded-lg group hover:scale-105 transition-transform duration-300">
                <div className="w-8 h-8 bg-black rounded flex items-center justify-center mr-3">
                   <span className="text-gold font-bold text-lg">E</span>
                </div>
                <div>
                  <span className="block text-black font-bold text-sm leading-none tracking-tight">ESGELA</span>
                  <span className="block text-gray-500 text-[10px] leading-none uppercase tracking-wider mt-0.5">Online Applications</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#home" className="flex items-center hover:text-gold transition-colors group">
                  <ChevronRight className="w-4 h-4 mr-2 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="flex items-center hover:text-gold transition-colors group">
                  <ChevronRight className="w-4 h-4 mr-2 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                  About Me
                </a>
              </li>
              <li>
                <a href="#experience" className="flex items-center hover:text-gold transition-colors group">
                  <ChevronRight className="w-4 h-4 mr-2 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                  Experience
                </a>
              </li>
              <li>
                <a href="#education" className="flex items-center hover:text-gold transition-colors group">
                  <ChevronRight className="w-4 h-4 mr-2 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                  Education
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services / Expertise */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Expertise</h4>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-gold transition-colors cursor-default">Full Stack Development</li>
              <li className="hover:text-gold transition-colors cursor-default">Data Analysis & BI</li>
              <li className="hover:text-gold transition-colors cursor-default">Process Improvement</li>
              <li className="hover:text-gold transition-colors cursor-default">AI Integration</li>
              <li className="hover:text-gold transition-colors cursor-default">Database Management</li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-gold mr-3 flex-shrink-0" />
                <span>Durban, KwaZulu Natal<br/>South Africa</span>
              </li>
              <li className="flex items-center group">
                <Phone className="w-5 h-5 text-gold mr-3 flex-shrink-0" />
                <a href="tel:+27784300901" className="group-hover:text-white transition-colors">078 430 0901</a>
              </li>
              <li className="flex items-center group">
                <Mail className="w-5 h-5 text-gold mr-3 flex-shrink-0" />
                <a href="mailto:Zibekeonwabe@gmail.com" className="group-hover:text-white transition-colors">Zibekeonwabe@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;