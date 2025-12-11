import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, ChevronDown } from 'lucide-react';
import image from './images/image1.jpeg'

const Hero: React.FC = () => {
  return (
    <div id="home" className="relative min-h-screen flex items-center bg-black overflow-hidden pt-20">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-zinc-900 to-black skew-x-12 transform origin-bottom z-0 opacity-50" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] z-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Content */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6 }}
             className="flex items-center justify-center lg:justify-start space-x-2 mb-6"
          >
             <div className="h-1 w-12 bg-gold"></div>
             <p className="text-gold font-bold tracking-[0.2em] uppercase text-sm">ICT Graduate & Developer</p>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight mb-6 leading-none"
          >
            Hello, I'm <br />
            <span className="text-white relative">
              Onwabe
              <span className="text-gold">.</span>
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-400 text-lg md:text-xl max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
          >
            I build digital excellence by bridging technology and analytics to support better decision-making and operational efficiency.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a 
              href="https://wa.me/27784300901" 
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-gold text-black font-bold uppercase tracking-wider overflow-hidden rounded-full shadow-[0_0_20px_rgba(253,185,19,0.3)] hover:shadow-[0_0_30px_rgba(253,185,19,0.5)] transition-all duration-300"
            >
              <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
              <span className="relative z-10 flex items-center transition-colors group-hover:text-black">
                <MessageCircle className="mr-2 w-5 h-5" /> Chat on WhatsApp
              </span>
            </a>
            <a 
              href="mailto:Zibekeonwabe@gmail.com" 
              className="group relative px-8 py-4 bg-zinc-900 border border-white/20 text-white font-bold uppercase tracking-wider overflow-hidden rounded-full hover:border-gold/50 transition-colors"
            >
              <div className="absolute inset-0 bg-white/10 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
              <span className="relative z-10 flex items-center">
                <Mail className="mr-2 w-5 h-5" /> Send Email
              </span>
            </a>
          </motion.div>
        </div>

        {/* Image Content */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
           <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8 }}
             className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[30rem] lg:h-[30rem]"
           >
             {/* Decorative circles */}
             <div className="absolute inset-0 border-2 border-gold/20 rounded-full animate-[spin_10s_linear_infinite]" />
             <div className="absolute inset-4 border border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
             
             {/* Main Image Container */}
             <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-gold/50 shadow-[0_0_30px_rgba(253,185,19,0.3)] bg-zinc-900">
                <img 
                  src={image} 
                  alt="Onwabe Zibeke" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
             </div>

             {/* Floating Badge */}
             <motion.div 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 1, duration: 0.5 }}
               className="absolute bottom-10 -left-4 md:left-0 bg-dark p-4 rounded-xl border-l-4 border-gold shadow-xl max-w-[200px]"
             >
                <p className="text-gold font-bold text-2xl">Change Maker</p>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Recognized at CCI</p>
             </motion.div>
           </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/50 hover:text-gold transition-colors"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.a>
    </div>
  );
};

export default Hero;