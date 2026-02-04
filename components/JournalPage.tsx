
import React, { useState, useEffect } from 'react';
import { getLiveFashionTrends } from '../services/geminiService';

const JournalPage: React.FC = () => {
  const [trends, setTrends] = useState<{ text: string, sources: any[] }>({ text: '', sources: [] });
  const [isTrendsLoading, setIsTrendsLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      const data = await getLiveFashionTrends();
      setTrends(data);
      setIsTrendsLoading(false);
    };
    fetchTrends();
  }, []);

  const articles = [
    { title: 'The Art of Bridal Elegance', date: 'February 2024', img: '/images/bridal_couture_collection_1770097761412.png', excerpt: 'Explore our latest bridal collection featuring traditional craftsmanship with modern sensibilities.' },
    { title: 'Wedding Season Essentials', date: 'January 2024', img: '/images/luxury_indian_textiles_1770097727859.png', excerpt: 'Timeless pieces for the entire family. From bride to groom, discover your perfect wedding attire.' }
  ];

  return (
    <div className="bg-brand-50 min-h-screen py-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <header className="text-center mb-32 pt-32">
          <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.5em] mb-4 block">Editorial</span>
          <h1 className="text-6xl md:text-8xl font-serif font-medium text-brand-900">Closétic Journal</h1>
        </header>

        {/* Live Trends Section using Gemini grounding */}
        <section className="mb-40 bg-white p-12 lg:p-20 border border-brand-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8">
            <span className="flex items-center space-x-2 text-[8px] font-bold text-brand-500 uppercase tracking-[0.2em]">
              <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-ping"></span>
              <span>Live from the Web</span>
            </span>
          </div>
          <h2 className="text-3xl font-serif mb-12 italic">Global Trend Radar</h2>

          {isTrendsLoading ? (
            <div className="space-y-4">
              <div className="h-4 bg-brand-50 animate-pulse w-full"></div>
              <div className="h-4 bg-brand-50 animate-pulse w-5/6"></div>
              <div className="h-4 bg-brand-50 animate-pulse w-4/6"></div>
            </div>
          ) : (
            <div className="animate-fade-in">
              <p className="text-gray-600 text-lg font-light leading-relaxed mb-10 tracking-wide max-w-4xl">
                {trends.text}
              </p>
              {trends.sources.length > 0 && (
                <div className="border-t border-brand-100 pt-8">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-900 mb-4">Verified Sources:</h4>
                  <div className="flex flex-wrap gap-6">
                    {trends.sources.map((s, idx) => (
                      <a key={idx} href={s.web?.uri} target="_blank" rel="noopener noreferrer" className="text-brand-500 hover:text-brand-900 transition-colors text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2">
                        <i className="fas fa-external-link-alt text-[8px]"></i>
                        <span>{s.web?.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-32">
          {articles.map((art, idx) => (
            <div key={idx} className="group cursor-pointer animate-card-reveal" style={{ animationDelay: `${idx * 0.15}s` }}>
              <div className="aspect-video overflow-hidden rounded-[2px] mb-10 shadow-lg">
                <img src={art.img} alt={art.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              </div>
              <div className="max-w-md">
                <p className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.3em] mb-4">{art.date}</p>
                <h2 className="text-3xl font-serif font-medium text-brand-900 mb-6 leading-tight group-hover:text-brand-500 transition-colors">{art.title}</h2>
                <p className="text-gray-500 font-light leading-relaxed mb-8">{art.excerpt}</p>
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] border-b border-brand-900 pb-2">Full Story</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JournalPage;
