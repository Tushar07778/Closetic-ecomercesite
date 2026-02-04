import React, { useState, useEffect } from 'react';
import { getOrders, getProducts, getInquiries, Order } from '../../services/firestoreService';

const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState({
        totalOrders: 0,
        totalRevenue: 0,
        pendingOrders: 0,
        totalProducts: 0,
        unreadInquiries: 0
    });
    const [recentOrders, setRecentOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            const [orders, products, inquiries] = await Promise.all([
                getOrders(),
                getProducts(),
                getInquiries()
            ]);

            const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
            const pendingOrders = orders.filter(o => o.status === 'pending').length;
            const unreadInquiries = inquiries.filter(i => !i.isRead).length;

            setStats({
                totalOrders: orders.length,
                totalRevenue,
                pendingOrders,
                totalProducts: products.length,
                unreadInquiries
            });

            setRecentOrders(orders.slice(0, 5));
        } catch (error) {
            console.error('Error loading dashboard:', error);
        } finally {
            setLoading(false);
        }
    };

    const StatCard = ({ title, value, icon, color, subtitle }: any) => (
        <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg bg-${color}-100 flex items-center justify-center`}>
                    <i className={`${icon} text-${color}-600 text-xl`}></i>
                </div>
                <span className="text-xs text-gray-400 uppercase tracking-widest">{title}</span>
            </div>
            <div className="text-3xl font-bold text-brand-900">{value}</div>
            {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        </div>
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <i className="fas fa-spinner fa-spin text-4xl text-brand-500 mb-4"></i>
                    <p className="text-gray-500">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Orders"
                    value={stats.totalOrders}
                    icon="fas fa-shopping-cart"
                    color="blue"
                    subtitle={`${stats.pendingOrders} pending`}
                />
                <StatCard
                    title="Total Revenue"
                    value={`₹${stats.totalRevenue.toLocaleString('en-IN')}`}
                    icon="fas fa-rupee-sign"
                    color="green"
                />
                <StatCard
                    title="Products"
                    value={stats.totalProducts}
                    icon="fas fa-tshirt"
                    color="purple"
                    subtitle="Wedding collections"
                />
                <StatCard
                    title="Inquiries"
                    value={stats.unreadInquiries}
                    icon="fas fa-envelope"
                    color="orange"
                    subtitle="Unread messages"
                />
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                    <h3 className="font-serif text-xl text-brand-900">Recent Orders</h3>
                    <span className="text-xs text-gray-500 uppercase tracking-widest">Last 5 orders</span>
                </div>

                {recentOrders.length === 0 ? (
                    <div className="p-12 text-center text-gray-400">
                        <i className="fas fa-inbox text-4xl mb-4"></i>
                        <p>No orders yet</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Order ID
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Customer
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Items
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Total
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Date
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {recentOrders.map(order => (
                                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-600">
                                            #{order.id.slice(0, 8)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div>
                                                <div className="text-sm font-medium text-brand-900">{order.customerName}</div>
                                                <div className="text-xs text-gray-500">{order.customerEmail}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {order.items.length} item(s)
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-brand-900">
                                            ₹{order.total.toLocaleString('en-IN')}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                    order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                                                        order.status === 'confirmed' ? 'bg-purple-100 text-purple-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(order.timestamp).toLocaleDateString('en-IN')}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-brand-900 to-brand-500 rounded-lg p-6 text-white">
                    <i className="fas fa-plus-circle text-3xl mb-3"></i>
                    <h4 className="font-serif text-xl mb-2">Add Product</h4>
                    <p className="text-sm text-brand-100 mb-4">Upload new wedding collection item</p>
                    <button className="bg-white text-brand-900 px-4 py-2 rounded text-sm font-bold hover:bg-brand-100 transition-colors">
                        Go to Products
                    </button>
                </div>

                <div className="bg-gradient-to-br from-purple-600 to-purple-400 rounded-lg p-6 text-white">
                    <i className="fas fa-chart-bar text-3xl mb-3"></i>
                    <h4 className="font-serif text-xl mb-2">View Reports</h4>
                    <p className="text-sm text-purple-100 mb-4">Analyze sales and performance</p>
                    <button className="bg-white text-purple-600 px-4 py-2 rounded text-sm font-bold hover:bg-purple-100 transition-colors">
                        Coming Soon
                    </button>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-orange-300 rounded-lg p-6 text-white">
                    <i className="fas fa-users text-3xl mb-3"></i>
                    <h4 className="font-serif text-xl mb-2">Customers</h4>
                    <p className="text-sm text-orange-100 mb-4">Manage customer relationships</p>
                    <button className="bg-white text-orange-500 px-4 py-2 rounded text-sm font-bold hover:bg-orange-100 transition-colors">
                        View Inquiries
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
