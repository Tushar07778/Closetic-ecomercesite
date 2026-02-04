
import React from 'react';
import { Page } from '../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-brand-900 text-white pt-24 pb-12 border-t border-brand-500/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <h2 className="font-serif text-3xl tracking-tighter">Closétic<span className="text-brand-500">.</span></h2>
            <p className="text-[10px] uppercase tracking-[0.3em] leading-loose text-gray-400 font-bold max-w-xs">
              Defining the frontier of Indian luxury. Heritage handlooms, modern silhouettes.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">The Collection</h4>
            <ul className="space-y-4 text-xs font-light tracking-widest uppercase">
              <li><button onClick={() => onNavigate(Page.SHOP)} className="hover:text-brand-500 transition-colors">Bridal Couture</button></li>
              <li><button onClick={() => onNavigate(Page.SHOP)} className="hover:text-brand-500 transition-colors">Contemporary Ethnic</button></li>
              <li><button onClick={() => onNavigate(Page.SHOP)} className="hover:text-brand-500 transition-colors">Hand-crafted Jewelry</button></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">Our Heritage</h4>
            <ul className="space-y-4 text-xs font-light tracking-widest uppercase">
              <li><button onClick={() => onNavigate(Page.ABOUT)} className="hover:text-brand-500 transition-colors">The Bharat Story</button></li>
              <li><button onClick={() => onNavigate(Page.JOURNAL)} className="hover:text-brand-500 transition-colors">Closétic Journal</button></li>
              <li><button onClick={() => onNavigate(Page.CONTACT)} className="hover:text-brand-500 transition-colors">New Delhi Flagship</button></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">Newsletter</h4>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest leading-relaxed">Join for exclusive bridal previews and artisan features.</p>
            <div className="flex border-b border-brand-500/30 pb-2">
              <input type="email" placeholder="EMAIL ADDRESS" className="bg-transparent text-[10px] tracking-widest uppercase focus:outline-none flex-1 placeholder-gray-600" />
              <button className="text-brand-500 hover:text-white transition-colors"><i className="fas fa-arrow-right"></i></button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-12 space-y-6 md:space-y-0">
          <p className="text-[9px] uppercase tracking-widest text-gray-500 font-bold">Closétic ARTISAN PVT. LTD. NEW DELHI</p>
          <div className="flex space-x-8 text-[9px] uppercase tracking-widest text-gray-500 font-bold">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">GST Compliance</a>
            <a href="#" className="hover:text-white transition-colors">Shipping Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
