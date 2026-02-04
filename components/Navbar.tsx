
import React, { useState, useEffect } from 'react';
import { Page } from '../types';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  onOpenAuth: () => void;
  onOpenCart: () => void;
  cartCount: number;
  isLoggedIn: boolean;
  userName?: string;
  userPhoto?: string;
  onLogout: () => void;
  currentPage: Page;
}

const Navbar: React.FC<NavbarProps> = ({
  onNavigate, onOpenAuth, onOpenCart, cartCount,
  isLoggedIn, userName, userPhoto, onLogout, currentPage
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    setShowUserMenu(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className={`fixed w-full z-[3000] transition-all duration-1000 ${(isScrolled || currentPage !== Page.HOME) ? 'bg-white/95 backdrop-blur-2xl shadow-sm' : 'bg-transparent'}`}>
      <div className={`bg-brand-900 text-brand-500 text-[9px] text-center tracking-[0.5em] font-bold uppercase transition-all duration-700 ease-in-out grid ${isScrolled ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] py-3 opacity-100'}`}>
        <div className="overflow-hidden">
          Discover Heritage Couture | Complimentary Express Delivery across Bharat
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative isolate">
        <div className={`flex justify-between items-center transition-all duration-700 ${isScrolled ? 'h-16 md:h-20' : 'h-24 md:h-28'}`}>
          <div className="flex items-center space-x-12">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`hover:text-brand-500 transition-colors focus:outline-none relative z-[3001] ${(isScrolled || isMobileMenuOpen || currentPage !== Page.HOME) ? 'text-brand-900' : 'text-white'}`}
            >
              <div className="space-y-1.5">
                <span className={`block h-0.5 w-6 bg-current transition-all duration-500 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block h-0.5 w-4 bg-current transition-all duration-500 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block h-0.5 w-6 bg-current transition-all duration-500 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
            <div className={`hidden lg:flex items-center space-x-10 text-[10px] font-bold uppercase tracking-[0.3em] ${(isScrolled || currentPage !== Page.HOME) ? 'text-brand-900' : 'text-white'}`}>
              {currentPage !== Page.HOME && (
                <button
                  onClick={() => handleNavClick(Page.HOME)}
                  className="hover:text-brand-500 transition-colors flex items-center space-x-2 border-r border-current/20 pr-8"
                  title="Back to Home"
                >
                  <i className="fas fa-arrow-left text-xs"></i>
                  <span>Home</span>
                </button>
              )}
              <button onClick={() => handleNavClick(Page.SHOP)} className={`hover:text-brand-500 transition-colors ${currentPage === Page.SHOP ? 'text-brand-500' : ''}`}>Shop</button>
              <button onClick={() => handleNavClick(Page.JOURNAL)} className={`hover:text-brand-500 transition-colors ${currentPage === Page.JOURNAL ? 'text-brand-500' : ''}`}>Journal</button>
              <button onClick={() => handleNavClick(Page.ABOUT)} className={`hover:text-brand-500 transition-colors ${currentPage === Page.ABOUT ? 'text-brand-500' : ''}`}>Story</button>
              <button onClick={() => handleNavClick(Page.CONTACT)} className={`hover:text-brand-500 transition-colors ${currentPage === Page.CONTACT ? 'text-brand-500' : ''}`}>Contact</button>
            </div>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2">
            <button onClick={() => handleNavClick(Page.HOME)} className={`font-serif text-3xl md:text-4xl font-medium tracking-tighter transition-all duration-700 ${(isScrolled || currentPage !== Page.HOME) ? 'text-brand-900' : 'text-white'}`}>
              Closétic<span className="text-brand-500">.</span>
            </button>
          </div>

          <div className="flex items-center space-x-6 md:space-x-10">
            <div className="relative">
              {isLoggedIn ? (
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className={`flex items-center space-x-3 hover:text-brand-500 transition-all ${(isScrolled || currentPage !== Page.HOME) ? 'text-brand-900' : 'text-white'}`}
                >
                  <img src={userPhoto} className="w-8 h-8 rounded-full border border-brand-500/20 shadow-sm" alt="Profile" />
                  <span className="hidden lg:inline text-[9px] font-bold uppercase tracking-[0.2em]">{userName}</span>
                </button>
              ) : (
                <button
                  onClick={onOpenAuth}
                  className={`flex items-center space-x-2 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-brand-500 transition-all ${(isScrolled || currentPage !== Page.HOME) ? 'text-brand-900' : 'text-white'}`}
                >
                  <i className="far fa-user text-sm"></i>
                  <span className="hidden sm:inline">Sign In</span>
                </button>
              )}

              {showUserMenu && isLoggedIn && (
                <div className="absolute right-0 mt-4 w-56 bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-brand-100 p-6 animate-fade-in z-[3002]">
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-4">Account</p>
                  <button onClick={() => handleNavClick(Page.DASHBOARD)} className="w-full text-left text-[9px] font-bold uppercase tracking-widest text-brand-900 hover:text-brand-500 transition-colors mb-4 block">Closétic Dashboard</button>
                  <button
                    onClick={() => { onLogout(); setShowUserMenu(false); }}
                    className="w-full text-left text-[9px] font-bold uppercase tracking-widest text-brand-900 hover:text-brand-500 transition-colors"
                  >
                    Logout Session
                  </button>
                </div>
              )}
            </div>

            <button onClick={onOpenCart} className={`relative hover:text-brand-500 transition-all ${(isScrolled || currentPage !== Page.HOME) ? 'text-brand-900' : 'text-white'}`}>
              <i className="fas fa-shopping-bag text-base"></i>
              {cartCount > 0 && (
                <span className="absolute -top-2.5 -right-2.5 bg-brand-500 text-white text-[8px] w-5 h-5 rounded-full flex items-center justify-center font-bold animate-fade-in border-2 border-brand-900">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu - slides down from navbar */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-brand-100">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <ul className="space-y-4">
              {[{ label: 'Home', p: Page.HOME }, { label: 'Shop', p: Page.SHOP }, { label: 'Journal', p: Page.JOURNAL }, { label: 'Story', p: Page.ABOUT }, { label: 'Contact', p: Page.CONTACT }].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleNavClick(item.p)}
                    className={`w-full text-left py-3 px-4 text-sm font-bold uppercase tracking-widest transition-all hover:bg-brand-50 hover:text-brand-500 ${currentPage === item.p ? 'text-brand-500 bg-brand-50' : 'text-brand-900'}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
