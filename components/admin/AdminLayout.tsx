import React, { useState } from 'react';
import { Page } from '../../types';

interface AdminLayoutProps {
    children: React.ReactNode;
    currentPage: string;
    onNavigate: (page: string) => void;
    onLogout: () => void;
    userName: string;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({
    children,
    currentPage,
    onNavigate,
    onLogout,
    userName
}) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-chart-line' },
        { id: 'products', label: 'Products', icon: 'fas fa-tshirt' },
        { id: 'orders', label: 'Orders', icon: 'fas fa-shopping-cart' },
        { id: 'inquiries', label: 'Inquiries', icon: 'fas fa-envelope' },
        { id: 'users', label: 'Users', icon: 'fas fa-users' },
        { id: 'analytics', label: 'Analytics', icon: 'fas fa-chart-bar' },
        { id: 'migration', label: 'Migration', icon: 'fas fa-database' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className={`bg-brand-900 text-white transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
                {/* Header */}
                <div className="p-6 border-b border-brand-500/20">
                    <div className="flex items-center justify-between">
                        {isSidebarOpen && (
                            <h1 className="font-serif text-2xl">
                                Closétic<span className="text-brand-500">.</span>
                            </h1>
                        )}
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="text-brand-500 hover:text-white transition-colors"
                        >
                            <i className={`fas fa-${isSidebarOpen ? 'times' : 'bars'}`}></i>
                        </button>
                    </div>
                    {isSidebarOpen && (
                        <p className="text-[9px] text-brand-500 uppercase tracking-widest mt-2">Admin Panel</p>
                    )}
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-2">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => onNavigate(item.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded transition-all ${currentPage === item.id
                                ? 'bg-brand-500 text-white'
                                : 'text-brand-100 hover:bg-brand-500/20 hover:text-white'
                                }`}
                        >
                            <i className={item.icon}></i>
                            {isSidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                        </button>
                    ))}
                </nav>

                {/* User Info & Logout */}
                <div className="p-4 border-t border-brand-500/20">
                    <div className={`flex items-center ${isSidebarOpen ? 'space-x-3' : 'justify-center'} mb-3`}>
                        <div className="w-10 h-10 bg-brand-500 rounded-full flex items-center justify-center text-white font-bold">
                            {userName.charAt(0).toUpperCase()}
                        </div>
                        {isSidebarOpen && (
                            <div className="flex-1">
                                <p className="text-sm font-medium">{userName}</p>
                                <p className="text-[10px] text-brand-500">Administrator</p>
                            </div>
                        )}
                    </div>
                    <button
                        onClick={onLogout}
                        className="w-full bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white px-4 py-2 rounded text-sm transition-all flex items-center justify-center space-x-2"
                    >
                        <i className="fas fa-sign-out-alt"></i>
                        {isSidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                {/* Top Bar */}
                <header className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-10">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-serif text-brand-900 capitalize">{currentPage}</h2>
                            <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">
                                Closétic Wedding Collections
                            </p>
                        </div>
                        <button
                            onClick={() => onNavigate('home')}
                            className="text-sm text-brand-500 hover:text-brand-900 flex items-center space-x-2 transition-colors"
                        >
                            <i className="fas fa-home"></i>
                            <span>View Store</span>
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
