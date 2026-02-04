
import React, { useState, useRef, useEffect } from 'react';
import { getAIStylistResponse } from '../services/geminiService';
import { Product } from '../types';

interface AIChatProps {
  products: Product[];
  weatherContext?: string;
}

const AIChat: React.FC<AIChatProps> = ({ products, weatherContext }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Welcome to Closétic concierge. How may I assist your style discovery today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (customMsg?: string) => {
    const userMsg = customMsg || input.trim();
    if (!userMsg || isLoading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const aiResponse = await getAIStylistResponse(userMsg, products, weatherContext);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-brand-900 text-brand-500 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center justify-center hover:scale-110 transition-transform active:scale-95 border border-brand-500/30 group overflow-hidden"
      >
        <div className="absolute inset-0 bg-brand-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-magic'} text-2xl relative z-10`}></i>
      </button>

      {/* Glassmorphic Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] sm:w-[420px] bg-white/80 backdrop-blur-2xl rounded-sm shadow-[0_40px_100px_rgba(0,0,0,0.2)] flex flex-col border border-brand-100 overflow-hidden animate-slide-up origin-bottom-right">
          <div className="p-6 bg-brand-900 text-white flex items-center justify-between border-b border-brand-500/20">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center animate-pulse">
                <i className="fas fa-sparkles text-sm text-white"></i>
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase">Concierge</h3>
                <p className="text-[9px] text-brand-500 font-bold uppercase tracking-[0.3em]">{weatherContext ? 'Weather-Aware' : 'Bespoke Styling'}</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-brand-500 hover:text-white transition-colors">
              <i className="fas fa-minus text-sm"></i>
            </button>
          </div>

          <div
            ref={scrollRef}
            className="h-[450px] overflow-y-auto p-6 space-y-6 bg-transparent custom-scrollbar"
          >
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 text-[13px] leading-[1.8] font-light tracking-wide ${m.role === 'user'
                    ? 'bg-brand-900 text-white rounded-sm rounded-tr-none'
                    : 'bg-brand-100/50 text-brand-900 border border-brand-100 rounded-sm rounded-tl-none italic'
                  }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-brand-100/30 p-4 rounded-sm border border-brand-100">
                  <div className="flex space-x-2">
                    <div className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-white/50">
            <div className="flex items-center space-x-3 bg-white border border-brand-100 rounded-sm px-4 shadow-inner">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Request style advice..."
                className="flex-1 bg-transparent py-4 text-xs font-light tracking-widest focus:outline-none placeholder-gray-400 uppercase"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="text-brand-500 hover:text-brand-900 transition-colors disabled:opacity-30"
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
            <p className="text-[8px] text-center text-gray-400 mt-4 tracking-[0.2em] uppercase">Powered by Gemini Grounding</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChat;
