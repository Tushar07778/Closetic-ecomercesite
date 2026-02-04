
import React from 'react';
import { User, Page } from '../types';

interface DashboardPageProps {
  user: User;
  onLogout: () => void;
  onNavigate?: (page: Page) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ user, onLogout, onNavigate }) => {
  const mockReservations = [
    { id: 'RES-9921', item: 'Silk Kanjeevaram Saree', status: 'In Atelier', price: '₹72,500', date: 'Oct 24, 2024' },
    { id: 'RES-8102', item: 'Heritage Gold Choker', status: 'Dispatched', price: '₹1,45,000', date: 'Oct 12, 2024' }
  ];

  const isAdmin = user.email === 'tushar24@navgurukul.org';

  return (
    <div className="bg-brand-50 min-h-screen pt-40 pb-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Profile Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          <div className="lg:col-span-2 bg-white p-12 border border-brand-100 shadow-sm flex flex-col md:flex-row items-center md:items-start space-y-8 md:space-y-0 md:space-x-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8">
              <span className="text-[8px] font-bold text-brand-500 uppercase tracking-[0.4em]">Tier: Gold Member</span>
            </div>
            <img src={user.photoURL} className="w-32 h-32 rounded-full border-4 border-brand-100 shadow-xl" alt="Profile" />
            <div className="flex-1 text-center md:text-left">
              <span className="text-[9px] font-bold text-brand-500 uppercase tracking-[0.5em] mb-4 block">Closétic Circle Elite</span>
              <h1 className="text-4xl font-serif text-brand-900 mb-4">{user.firstName} {user.lastName}</h1>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-8">{user.email}</p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                {isAdmin && onNavigate && (
                  <button
                    onClick={() => onNavigate(Page.ADMIN)}
                    className="bg-purple-600 text-white px-8 py-3 text-[9px] font-bold uppercase tracking-widest hover:bg-purple-700 transition-all flex items-center space-x-2"
                  >
                    <i className="fas fa-cog"></i>
                    <span>Admin Panel</span>
                  </button>
                )}
                <button className="bg-brand-900 text-white px-8 py-3 text-[9px] font-bold uppercase tracking-widest hover:bg-brand-500 transition-all">Edit Profile</button>
                <button onClick={onLogout} className="border border-brand-100 px-8 py-3 text-[9px] font-bold uppercase tracking-widest hover:bg-brand-900 hover:text-white transition-all">Logout</button>
              </div>
            </div>
          </div>

          <div className="bg-brand-900 p-12 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-brand-500"></div>
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-500 mb-6">Circle Membership</h3>
              <p className="text-3xl font-serif mb-2">Member Since</p>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-8">October 2024</p>
            </div>
            <div className="pt-8 border-t border-white/10">
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] mb-2">Private Concierge Code</p>
              <p className="text-xl font-serif tracking-tighter">CLT-IND-8829</p>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Recent Activity */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between border-b border-brand-100 pb-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-900">Recent Reservations</h4>
              <button className="text-[9px] font-bold uppercase tracking-widest text-brand-500 hover:underline">View All</button>
            </div>

            <div className="space-y-4">
              {mockReservations.map(res => (
                <div key={res.id} className="bg-white p-8 border border-brand-100 flex items-center justify-between group hover:border-brand-900 transition-all">
                  <div>
                    <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mb-2">{res.id} • {res.date}</p>
                    <h5 className="text-sm font-serif text-brand-900">{res.item}</h5>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-serif text-brand-900 mb-2">{res.price}</p>
                    <span className="text-[8px] font-bold uppercase tracking-[0.2em] px-3 py-1 bg-brand-50 text-brand-500">{res.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Style Preferences */}
          <div className="space-y-8">
            <div className="border-b border-brand-100 pb-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-900">Bespoke Preferences</h4>
            </div>
            <div className="bg-white p-10 border border-brand-100 space-y-8">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400 mb-4">Preferred Textiles</p>
                <div className="flex flex-wrap gap-2">
                  {['Banarasi Silk', 'Chanderi', 'Pashmina'].map(tag => (
                    <span key={tag} className="text-[9px] border border-brand-100 px-3 py-1 font-bold uppercase text-brand-900">{tag}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400 mb-4">Occasion Interest</p>
                <p className="text-xs font-light tracking-wide uppercase leading-relaxed italic">Bridal Galas, Heritage Dinner Parties, Red Carpet Events.</p>
              </div>
              <button className="w-full border border-brand-900 text-brand-900 py-4 text-[9px] font-bold uppercase tracking-widest hover:bg-brand-900 hover:text-white transition-all">
                Update Style Profile
              </button>
            </div>

            <div className="bg-brand-100 p-8 border border-brand-500/10">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-500 mb-2">Concierge Tip</p>
              <p className="text-[11px] font-serif text-brand-900 leading-relaxed italic">
                "Our DLF Emporio flagship has just received a private shipment of hand-woven Zari. Would you like to reserve a viewing?"
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
