
import React, { useState } from 'react';

const AboutPage: React.FC = () => {
  const [activeYear, setActiveYear] = useState(2020);

  const timeline = [
    { year: 2018, title: 'The Vision', desc: 'Founded in New Delhi with a dream to revive Indian handloom heritage' },
    { year: 2019, title: 'First Collection', desc: 'Launched debut collection featuring 50 master weavers from Varanasi' },
    { year: 2020, title: 'Global Recognition', desc: 'Featured in Vogue India and Elle for contemporary Indian luxury' },
    { year: 2022, title: 'Artisan Network', desc: 'Partnered with 400+ artisans across 12 Indian states' },
    { year: 2024, title: 'Sustainable Future', desc: 'Launched zero-waste collection using 100% natural fibers' }
  ];

  return (
    <div className="bg-brand-50 min-h-screen animate-fade-in overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/luxury_boutique_interior_1770097853399.png"
            alt="Indian Heritage Architecture"
            className="w-full h-full object-cover grayscale opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-50/50 via-transparent to-brand-50"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.8em] mb-10 block animate-slide-up">The Essence of Indian Craft</span>
          <h1 className="text-6xl md:text-[8rem] lg:text-[10rem] font-serif font-medium text-brand-900 leading-[1] mb-12 animate-slide-up stagger-1">
            Soul of <br /> <span className="italic">Bharat.</span>
          </h1>
          <div className="w-px h-32 bg-brand-900 mx-auto animate-float"></div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-32 space-y-40">

        {/* Brand Story Introduction */}
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.6em] block">Our Heritage</span>
          <h2 className="text-4xl md:text-6xl font-serif font-medium text-brand-900 leading-tight">
            Where Ancient Craftsmanship Meets Modern Elegance
          </h2>
          <p className="text-lg text-brand-900/70 font-light leading-relaxed tracking-wide">
            Closétic was born from a profound respect for India's 5,000-year textile legacy. We believe that true luxury lies not in opulence, but in the quiet confidence of masterful craftsmanship. Each piece in our collection is a love letter to the artisans who keep India's heritage alive.
          </p>
        </div>

        {/* Founder Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 space-y-8">
            <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.5em] block">The Beginning</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-brand-900 tracking-tight">A Journey Through Silk Routes</h2>
            <div className="space-y-6 text-brand-900/70 leading-relaxed">
              <p>
                In 2018, our founder traveled through the weaving villages of India, witnessing the slow disappearance of ancestral crafts. What began as a personal quest to preserve handloom traditions transformed into Closétic—a platform that bridges master artisans with the modern world.
              </p>
              <p>
                We don't just create garments; we curate stories. Every thread tells of generations of knowledge passed down through calloused hands. Every pattern echoes the songs sung in weaving villages at dawn.
              </p>
            </div>
            <div className="flex items-center space-x-4 pt-6 border-t border-brand-100">
              <div className="w-16 h-16 rounded-full bg-brand-900 flex items-center justify-center text-white font-serif text-2xl">C</div>
              <div>
                <p className="font-bold text-sm text-brand-900 tracking-wide">Closétic Founding Team</p>
                <p className="text-[10px] text-brand-500 uppercase tracking-widest font-bold">New Delhi, Bharat</p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative group">
            <div className="aspect-[3/4] overflow-hidden rounded-[2px] shadow-2xl">
              <img
                src="/images/artisan_weaving_loom_1770097744960.png"
                alt="Artisan at work"
                className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-8 shadow-xl max-w-xs border border-brand-100">
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-900 mb-2">Heritage Weaving</p>
              <p className="text-xs text-brand-900/60 italic leading-relaxed">Master artisans dedicate 200+ hours to a single piece</p>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="space-y-20">
          <div className="text-center">
            <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.6em] block mb-4">Our Journey</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-brand-900">Milestones of Excellence</h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 right-0 h-px bg-brand-100 top-8 hidden md:block"></div>

            {/* Timeline Items */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
              {timeline.map((item) => (
                <button
                  key={item.year}
                  onClick={() => setActiveYear(item.year)}
                  className={`relative text-center transition-all duration-500 ${activeYear === item.year ? 'scale-105' : 'opacity-50 hover:opacity-100'}`}
                >
                  <div className={`w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center font-bold text-sm transition-all duration-500 ${activeYear === item.year
                    ? 'bg-brand-900 text-white shadow-xl'
                    : 'bg-white border-2 border-brand-100 text-brand-900'
                    }`}>
                    {item.year}
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-900 mb-2">{item.title}</h4>
                  <p className={`text-[10px] text-brand-900/60 leading-relaxed transition-all duration-500 ${activeYear === item.year ? 'opacity-100' : 'opacity-0 md:opacity-100'
                    }`}>
                    {item.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Craftsmanship Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <div className="relative group overflow-hidden">
            <img
              src="/images/silk_fabric_draping_1770097871799.png"
              alt="Indian Silk detail"
              className="w-full h-[800px] object-cover rounded-[1px] shadow-2xl transition-transform duration-[3000ms] group-hover:scale-110"
            />
            <div className="absolute bottom-10 left-10 bg-white/90 backdrop-blur-xl p-8 max-w-xs shadow-xl">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-brand-900 mb-4">Varanasi Looms</h3>
              <p className="text-xs text-brand-900/60 leading-relaxed italic">Our gold-threaded Zari is hand-woven by master artisans in Kashi, preserving a 500-year-old legacy of royal couture.</p>
            </div>
          </div>
          <div className="space-y-12">
            <div>
              <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.5em] block mb-6">Craftsmanship</span>
              <h2 className="text-5xl font-serif font-medium text-brand-900 tracking-tight mb-8">The Modern <br /> Maharajah.</h2>
              <p className="text-brand-900/70 text-xl font-light leading-relaxed tracking-wide">
                Closétic was founded on the belief that Indian luxury doesn't need to be loud. We strip back the excess to find the pure elegance of the hand-woven fabric. It is a dialogue between India's past and its global future.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-12 border-t border-brand-100 pt-12">
              <div>
                <p className="text-4xl font-serif text-brand-900 mb-2">400+</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-500">Master Artisans</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-brand-900 mb-2">100%</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-500">Natural Fibers</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-brand-900 mb-2">12</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-500">Indian States</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-brand-900 mb-2">200+</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-500">Hours/Piece</p>
              </div>
            </div>
          </div>
        </div>

        {/* Artisan Showcase */}
        <div className="space-y-16">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.6em] block mb-4">Meet Our Artisans</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-brand-900 mb-6">The Hands Behind Heritage</h2>
            <p className="text-brand-900/70 leading-relaxed">
              Every Closétic piece carries the soul of its creator. Meet the master craftspeople who transform thread into art.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Rajesh Kumar', craft: 'Zari Weaver', location: 'Varanasi, UP', years: '35 Years', image: '/images/insta_workspace_artisan_1770098220946.png' },
              { name: 'Lakshmi Devi', craft: 'Block Printer', location: 'Jaipur, Rajasthan', years: '28 Years', image: '/images/heritage_craft_detail_1770097799503.png' },
              { name: 'Arjun Singh', craft: 'Embroidery Master', location: 'Lucknow, UP', years: '42 Years', image: '/images/insta_fabric_texture_1770098170351.png' }
            ].map((artisan, idx) => (
              <div key={idx} className="group">
                <div className="aspect-[3/4] overflow-hidden rounded-[2px] mb-6 shadow-lg">
                  <img
                    src={artisan.image}
                    alt={artisan.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <h4 className="text-sm font-bold text-brand-900 mb-1">{artisan.name}</h4>
                <p className="text-[10px] text-brand-500 uppercase tracking-widest font-bold mb-2">{artisan.craft}</p>
                <p className="text-[10px] text-brand-900/60 uppercase tracking-wider">{artisan.location} • {artisan.years}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy Banner */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden rounded-[2px]">
          <img src="/images/luxury_indian_textiles_1770097727859.png" className="absolute inset-0 w-full h-full object-cover" alt="Indian Textiles" />
          <div className="absolute inset-0 bg-brand-900/70"></div>
          <div className="relative z-10 text-center max-w-3xl px-6">
            <h3 className="text-3xl md:text-5xl font-serif italic text-white mb-10 leading-tight">"We don't sell garments. We curate stories of heritage that you wear on your soul."</h3>
            <p className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.5em]">Closétic India Philosophy</p>
          </div>
        </section>

        {/* Values Grid */}
        <div className="space-y-16">
          <div className="text-center">
            <span className="text-[10px] font-bold text-brand-500 uppercase tracking-[0.6em] block mb-4">Core Values</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-brand-900">What We Stand For</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 pb-20">
            {[
              { title: 'Hand-Woven Legacy', icon: 'fa-hand-holding-heart', desc: 'Partnering with local weaving clusters across Uttar Pradesh, Gujarat, and Bengal to preserve ancestral techniques.' },
              { title: 'Royal Precision', icon: 'fa-gem', desc: 'Every button is hand-carved from natural materials. Every seam is hand-finished with surgical precision.' },
              { title: 'Empowering Artisans', icon: 'fa-users', desc: 'Direct-to-artisan model ensuring fair wages, healthcare benefits, and sustainable livelihoods for craft communities.' }
            ].map((val, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-20 h-20 bg-white border-2 border-brand-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm group-hover:bg-brand-900 group-hover:border-brand-900 group-hover:text-white transition-all duration-500">
                  <i className={`fas ${val.icon} text-2xl`}></i>
                </div>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-4 text-brand-900">{val.title}</h4>
                <p className="text-brand-900/60 text-sm font-light leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sustainability Commitment */}
        <div className="bg-white border border-brand-100 p-16 md:p-20 space-y-8 shadow-sm">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="w-12 h-px bg-brand-500"></div>
            <i className="fas fa-leaf text-brand-500 text-2xl"></i>
            <div className="w-12 h-px bg-brand-500"></div>
          </div>
          <h3 className="text-3xl md:text-4xl font-serif font-medium text-brand-900 text-center mb-6">Our Pledge to Earth</h3>
          <p className="text-center text-brand-900/70 leading-relaxed max-w-3xl mx-auto mb-12">
            By 2025, Closétic commits to 100% biodegradable packaging, carbon-neutral shipping, and zero-waste production. We believe luxury and sustainability are not contradictions—they're necessities.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center border-t border-brand-100 pt-12">
            <div>
              <p className="text-3xl font-serif text-brand-500 mb-2">0%</p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-brand-900">Synthetic Fibers</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-brand-500 mb-2">100%</p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-brand-900">Natural Dyes</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-brand-500 mb-2">85%</p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-brand-900">Water Reduction</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-brand-500 mb-2">Zero</p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-brand-900">Waste Goal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
