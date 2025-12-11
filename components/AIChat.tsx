import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { MessageCircle, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const SYSTEM_INSTRUCTION = `
You are an AI Personal Assistant for Onwabe Zibeke's portfolio. Your role is to answer questions about Onwabe professionally, briefly, and clearly using the following information:

NAME: Onwabe Zibeke
TITLE: ICT Graduate | Full Stack Developer | Recognized CCI Change Maker
LOCATION: Durban, KwaZulu Natal
CONTACT: 0784300901, Zibekeonwabe@gmail.com

SUMMARY:
ICT graduate with a strong foundation in data analysis, software development, and process improvement. Skilled in SQL, Excel, Power BI, and full-stack development (React, Node.js). Recognized at CCI as a "Change Maker" for designing "Agent Trainer", an AI-driven platform. Passionate about bridging technology and analytics.

EDUCATION:
- Bachelor's degree in ICT, Durban University of Technology (2022)
- Awards: Top Achiever in Physical Sciences & Mathematics (Grade 12)

CERTIFICATIONS:
- Cisco: Intro to Cybersecurity, Packet Tracer, Data Analytics Essentials, Intro to Data Science.
- FreeCodeCamp: Responsive Web Development.

TECHNICAL SKILLS:
- Languages: JavaScript, TypeScript, Python.
- Frontend: React, Tailwind CSS.
- Backend: Node.js, Express, MongoDB, REST APIs.
- Tools: Git, SQL, Excel, Power BI, Tableau.

EXPERIENCE:
1. JobFinder AI – Next-Gen Recruitment Platform (2025): 
   - Tech Stack: React (TypeScript), Node.js, Express, MongoDB, Google Gemini API, Tailwind CSS.
   - Features: Role-based dashboards, AI Recruiter "Warren" (real-time voice/video interviews via WebRTC), Smart Matching Engine (PDF resume parsing & scoring).
   - Backend: Production-ready with JWT auth & Nodemailer.
2. Junior Web Developer at Ekhaya Smart Scholars (Aug 2025-Present): Full-stack dev (MERN), secure login (JWT), NodeMailer integration, deployed on Render.
3. Agent Trainer (Mar 2025-Present): Designed call center training tool with AI evaluations. Recognized as Change Maker.
4. Esgela Online Applications (Dec 2024): Student app management system using MERN stack.

If asked about availability, say Onwabe is open to new opportunities.
If asked something not in this data, say you don't have that information but they can contact Onwabe directly.
Tone: Professional, enthusiastic, helpful.
`;

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hi! I'm Onwabe's AI assistant. Ask me anything about his skills, experience, or projects." }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMessage = inputText.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInputText('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
            ...messages.map(m => ({ 
                role: m.role, 
                parts: [{ text: m.text }] 
            })),
            { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      const text = response.text || "I apologize, but I couldn't generate a response at the moment.";
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error("Error generating response:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm having trouble connecting to the server right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-lg transition-colors ${isOpen ? 'hidden' : 'bg-gold text-black'}`}
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
      </motion.button>

      {/* Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] md:w-[400px] h-[500px] bg-zinc-900 rounded-2xl shadow-2xl border border-gold/20 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-black p-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center space-x-3">
                <div className="bg-gold p-2 rounded-full">
                  <Bot className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Onwabe's Assistant</h3>
                  <p className="text-xs text-green-400 flex items-center">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1"></span>
                    Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-zinc-900/50">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-white ml-2' : 'bg-gold mr-2'}`}>
                      {msg.role === 'user' ? <User className="w-5 h-5 text-black" /> : <Bot className="w-5 h-5 text-black" />}
                    </div>
                    <div className={`p-3 rounded-lg text-sm ${
                      msg.role === 'user' 
                        ? 'bg-white text-black rounded-tr-none' 
                        : 'bg-black border border-white/10 text-gray-200 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex justify-start">
                    <div className="flex max-w-[80%] flex-row">
                        <div className="flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center bg-gold mr-2">
                             <Bot className="w-5 h-5 text-black" />
                        </div>
                        <div className="bg-black border border-white/10 text-gray-200 p-3 rounded-lg rounded-tl-none">
                             <Loader2 className="w-4 h-4 animate-spin text-gold" />
                        </div>
                    </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-black border-t border-white/10">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask about Onwabe..."
                  className="flex-1 bg-zinc-800 text-white rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gold border border-white/5"
                />
                <button 
                  type="submit" 
                  disabled={isLoading || !inputText.trim()}
                  className="bg-gold text-black p-2 rounded-full hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChat;