import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <Section id="contact" title="Get In Touch" subtitle="Contact Me" className="bg-dark">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Info Column */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-white mb-6">Let's Discuss Your Project</h3>
          <p className="text-gray-400 mb-10 text-lg">
            I am currently available for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="space-y-8">

            <div className="flex items-start">
              <div className="flex-shrink-0 bg-black p-4 border border-white/10 rounded-lg text-gold">
                <Phone className="w-6 h-6" />
              </div>
              <div className="ml-6">
                <h4 className="text-lg font-bold text-white">Phone</h4>
                <p className="text-gray-400 mt-1">078 430 0901</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 bg-black p-4 border border-white/10 rounded-lg text-gold">
                <Mail className="w-6 h-6" />
              </div>
              <div className="ml-6">
                <h4 className="text-lg font-bold text-white">Email</h4>
                <p className="text-gray-400 mt-1">Zibekeonwabe@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 bg-black p-4 border border-white/10 rounded-lg text-gold">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="ml-6">
                <h4 className="text-lg font-bold text-white">Location</h4>
                <p className="text-gray-400 mt-1">Durban, KwaZulu Natal</p>
              </div>
            </div>

          </div>
        </motion.div>

        {/* MAP COLUMN */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-xl overflow-hidden border border-white/5 shadow-lg"
        >
          <iframe
            title="Durban Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d358225.8436087059!2d30.743!3d-29.8587!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ef7a9b7aeeeb089%3A0xff219c2f4782550a!2sDurban%2C%20South%20Africa!5e0!3m2!1sen!2sza!4v1700000000000!5m2!1sen!2sza"
            width="100%"
            height="450"
            loading="lazy"
            style={{ border: 0 }}
            allowFullScreen
          ></iframe>
        </motion.div>

      </div>
    </Section>
  );
};

export default Contact;