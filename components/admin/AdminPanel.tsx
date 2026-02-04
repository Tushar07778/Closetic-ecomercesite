import React, { useState, useEffect } from 'react';
import { Page } from '../../types';
import AdminLayout from './AdminLayout';
import AdminDashboard from './AdminDashboard';
import AdminProducts from './AdminProducts';
import AdminOrders from './AdminOrders';
import AdminInquiries from './AdminInquiries';
import Analytics from './Analytics';
import MigrationTool from './MigrationTool';
import AdminUsers from './AdminUsers';

interface AdminPanelProps {
    onNavigate: (page: Page) => void;
    onLogout: () => void;
    userName: string;
    userEmail: string;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onNavigate, onLogout, userName, userEmail }) => {
    const [currentPage, setCurrentPage] = useState('dashboard');

    // Check if user is admin
    const isAdmin = userEmail === 'tushar24@navgurukul.org';

    if (!isAdmin) {
        return (
            <div className="min-h-screen bg-brand-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-lg shadow-xl p-12 text-center max-w-md">
                    <i className="fas fa-lock text-6xl text-red-500 mb-6"></i>
                    <h2 className="text-3xl font-serif text-brand-900 mb-4">Access Denied</h2>
                    <p className="text-gray-600 mb-8">
                        You don't have permission to access the admin panel.
                        <br />
                        Only authorized administrators can access this area.
                    </p>
                    <button
                        onClick={() => onNavigate(Page.HOME)}
                        className="bg-brand-900 text-white px-8 py-3 rounded hover:bg-brand-500 transition-colors"
                    >
                        Back to Store
                    </button>
                </div>
            </div>
        );
    }

    const handleAdminNavigate = (page: string) => {
        if (page === 'home') {
            onNavigate(Page.HOME);
        } else {
            setCurrentPage(page);
        }
    };

    const renderPage = () => {
        switch (currentPage) {
            case 'dashboard':
                return <AdminDashboard />;
            case 'products':
                return <AdminProducts />;
            case 'orders':
                return <AdminOrders />;
            case 'inquiries':
                return <AdminInquiries />;
            case 'users':
                return <AdminUsers />;
            case 'analytics':
                return <Analytics />;
            case 'migration':
                return <MigrationTool />;
            default:
                return <AdminDashboard />;
        }
    };

    return (
        <AdminLayout
            currentPage={currentPage}
            onNavigate={handleAdminNavigate}
            onLogout={onLogout}
            userName={userName}
        >
            {renderPage()}
        </AdminLayout>
    );
};

export default AdminPanel;
