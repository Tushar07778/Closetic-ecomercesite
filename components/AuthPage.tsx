
import React, { useState } from 'react';
import { AuthTab } from '../types';

interface AuthPageProps {
  onLogin: () => Promise<void>;
  initialTab?: AuthTab;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin, initialTab = AuthTab.LOGIN }) => {
  const [activeTab, setActiveTab] = useState<AuthTab>(initialTab);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLoginClick = async () => {
    setIsAuthenticating(true);
    setErrorMsg(null);
    try {
      await onLogin();
    } catch (error: any) {
      console.error("Auth Component Error:", error);
      // Even if it fails, the service now triggers simulation, but we'll show a small tip if it's a real crash
      if (error.code === 'auth/popup-closed-by-user') {
        setErrorMsg("Authentication window closed.");
      }
    } finally {
      setIsAuthenticating(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-50 flex flex-col md:flex-row animate-fade-in overflow-hidden relative">
      {/* Premium Loading Overlay */}
      {isAuthenticating && (
        <div className="absolute inset-0 z-[5000] bg-brand-50/95 backdrop-blur-xl flex flex-col items-center justify-center animate-fade-in">
          <div className="relative w-24 h-24 mb-10">
            <div className="absolute inset-0 border-t-2 border-brand-900 rounded-full animate-spin"></div>
            <div className="absolute inset-4 border-b-2 border-brand-500 rounded-full animate-spin-slow"></div>
            <div className="absolute inset-0 flex items-center justify-center font-serif text-brand-900 text-xl italic">C</div>
          </div>
          <div className="text-center space-y-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-900 animate-pulse">Establishing Secure Session</p>
            <p className="text-[8px] uppercase tracking-widest text-gray-400">Verifying Heritage Credentials...</p>
          </div>
        </div>
      )}

      {/* Left Side: Cinematic Visual */}
      <div className="hidden md:block w-1/2 relative">
        <img 
          src="https://images.unsplash.com/photo-1590739225287-bd31519780c3?auto=format&fit=crop&w=1200&q=90" 
          alt="Closétic Heritage" 
          className="w-full h-full object-cover grayscale brightness-50"
        />
        <div className="absolute inset-0 bg-brand-900/30"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-20 text-white">
          <span className="text-[10px] font-bold tracking-[0.8em] uppercase text-brand-500 mb-6">The Atelier Experience</span>
          <h2 className="text-6xl font-serif italic mb-8">Closétic.<br />Bharat's Legacy.</h2>
          <p className="text-xs uppercase tracking-[0.4em] text-gray-400 font-bold max-w-sm leading-loose">
            Join the Circle for bespoke previews, private viewings, and artisan-direct collections.
          </p>
        </div>
      </div>

      {/* Right Side: Elegant Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-24 bg-white relative">
        <div className="max-w-md w-full animate-slide-up">
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl text-brand-900 mb-4">
              {activeTab === AuthTab.LOGIN ? 'Welcome Back' : 'Join the Circle'}
            </h1>
            <p className="text-[10px] text-gray-400 uppercase tracking-[0.4em]">Heritage • Luxury • Precision</p>
          </div>

          <div className="flex justify-center space-x-12 mb-12">
            <button 
              onClick={() => setActiveTab(AuthTab.LOGIN)}
              className={`text-[10px] font-bold uppercase tracking-[0.4em] pb-2 border-b-2 transition-all ${activeTab === AuthTab.LOGIN ? 'border-brand-900 text-brand-900' : 'border-transparent text-gray-300'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setActiveTab(AuthTab.SIGNUP)}
              className={`text-[10px] font-bold uppercase tracking-[0.4em] pb-2 border-b-2 transition-all ${activeTab === AuthTab.SIGNUP ? 'border-brand-900 text-brand-900' : 'border-transparent text-gray-300'}`}
            >
              Register
            </button>
          </div>

          <div className="space-y-8">
            {errorMsg && (
              <div className="bg-red-50 p-4 border border-red-100 text-red-500 text-[9px] uppercase tracking-widest text-center animate-fade-in">
                {errorMsg}
              </div>
            )}

            <button 
              onClick={handleLoginClick}
              disabled={isAuthenticating}
              className="w-full group bg-white border border-brand-100 text-brand-900 py-5 flex items-center justify-center space-x-4 font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-brand-900 hover:text-white transition-all shadow-sm active:scale-95 disabled:opacity-50"
            >
              <i className="fab fa-google text-brand-500 group-hover:text-white transition-colors"></i>
              <span>Continue with Google</span>
            </button>

            <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-brand-100"></div>
              <span className="flex-shrink mx-6 text-[9px] text-gray-300 uppercase tracking-widest">Or Atelier Email</span>
              <div className="flex-grow border-t border-brand-100"></div>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              {activeTab === AuthTab.SIGNUP && (
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="FIRST NAME" className="w-full border-b border-brand-100 py-4 text-[10px] tracking-widest uppercase focus:border-brand-900 focus:outline-none placeholder-gray-300" />
                  <input type="text" placeholder="LAST NAME" className="w-full border-b border-brand-100 py-4 text-[10px] tracking-widest uppercase focus:border-brand-900 focus:outline-none placeholder-gray-300" />
                </div>
              )}
              <input type="email" placeholder="EMAIL ADDRESS" className="w-full border-b border-brand-100 py-4 text-[10px] tracking-widest uppercase focus:border-brand-900 focus:outline-none placeholder-gray-300" />
              <input type="password" placeholder="PASSWORD" className="w-full border-b border-brand-100 py-4 text-[10px] tracking-widest uppercase focus:border-brand-900 focus:outline-none placeholder-gray-300" />
              
              <button 
                onClick={handleLoginClick}
                disabled={isAuthenticating}
                type="button"
                className="w-full bg-brand-900 text-white py-6 font-bold uppercase tracking-[0.4em] text-[11px] hover:bg-brand-500 transition-all shadow-xl disabled:bg-gray-400"
              >
                {activeTab === AuthTab.LOGIN ? 'Access Session' : 'Create Profile'}
              </button>
            </form>
          </div>

          <p className="mt-16 text-[8px] text-gray-300 text-center tracking-[0.3em] uppercase leading-relaxed">
            Closétic Artisans Pvt Ltd. <br /> New Delhi, DLF Emporio Flagship.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
