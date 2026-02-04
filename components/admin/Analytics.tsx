import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getOrders, getProducts } from '../../services/firestoreService';

const Analytics: React.FC = () => {
    const [revenueData, setRevenueData] = useState<any[]>([]);
    const [categoryData, setCategoryData] = useState<any[]>([]);
    const [roleData, setRoleData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAnalytics();
    }, []);

    const loadAnalytics = async () => {
        try {
            const [orders, products] = await Promise.all([getOrders(), getProducts()]);

            // Revenue by day (last 7 days)
            const last7Days = Array.from({ length: 7 }, (_, i) => {
                const date = new Date();
                date.setDate(date.getDate() - (6 - i));
                return date.toISOString().split('T')[0];
            });

            const revenueByDay = last7Days.map(date => {
                const dayOrders = orders.filter(o =>
                    new Date(o.timestamp).toISOString().split('T')[0] === date
                );
                const revenue = dayOrders.reduce((sum, o) => sum + o.total, 0);
                const orderCount = dayOrders.length;

                return {
                    date: new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
                    revenue: revenue,
                    orders: orderCount
                };
            });

            setRevenueData(revenueByDay);

            // Products by category
            const categoryMap = new Map<string, number>();
            products.forEach(p => {
                categoryMap.set(p.category, (categoryMap.get(p.category) || 0) + 1);
            });

            const categoryStats = Array.from(categoryMap.entries()).map(([name, count]) => ({
                name,
                count
            }));
            setCategoryData(categoryStats);

            // Products by wedding role
            const roleMap = new Map<string, number>();
            products.forEach(p => {
                roleMap.set(p.weddingRole, (roleMap.get(p.weddingRole) || 0) + 1);
            });

            const roleStats = Array.from(roleMap.entries()).map(([name, count]) => ({
                name,
                count
            }));
            setRoleData(roleStats);

        } catch (error) {
            console.error('Error loading analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    const COLORS = ['#8B4513', '#D4AF37', '#C19A6B', '#E6BE8A', '#F5DEB3', '#DEB887'];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <i className="fas fa-spinner fa-spin text-4xl text-brand-500 mb-4"></i>
                    <p className="text-gray-500">Loading analytics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-serif text-brand-900">Analytics & Insights</h2>
                <button
                    onClick={loadAnalytics}
                    className="text-sm text-brand-500 hover:text-brand-900 flex items-center space-x-2"
                >
                    <i className="fas fa-sync-alt"></i>
                    <span>Refresh</span>
                </button>
            </div>

            {/* Revenue Chart */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-serif text-brand-900 mb-4 flex items-center">
                    <i className="fas fa-chart-line text-brand-500 mr-3"></i>
                    Revenue Trend (Last 7 Days)
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="date" stroke="#666" style={{ fontSize: '12px' }} />
                        <YAxis stroke="#666" style={{ fontSize: '12px' }} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px' }}
                            formatter={(value: any) => `₹${value.toLocaleString('en-IN')}`}
                        />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="#8B4513"
                            strokeWidth={3}
                            dot={{ fill: '#8B4513', r: 5 }}
                            activeDot={{ r: 7 }}
                            name="Revenue (₹)"
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Orders Chart */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-serif text-brand-900 mb-4 flex items-center">
                    <i className="fas fa-shopping-cart text-brand-500 mr-3"></i>
                    Orders Trend (Last 7 Days)
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="date" stroke="#666" style={{ fontSize: '12px' }} />
                        <YAxis stroke="#666" style={{ fontSize: '12px' }} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px' }}
                        />
                        <Legend />
                        <Bar
                            dataKey="orders"
                            fill="#D4AF37"
                            radius={[8, 8, 0, 0]}
                            name="Number of Orders"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Products by Category */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-serif text-brand-900 mb-4 flex items-center">
                        <i className="fas fa-tags text-brand-500 mr-3"></i>
                        Products by Category
                    </h3>
                    {categoryData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="count"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="text-center text-gray-400 py-12">
                            <i className="fas fa-inbox text-4xl mb-3"></i>
                            <p>No category data available</p>
                        </div>
                    )}
                </div>

                {/* Products by Wedding Role */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-serif text-brand-900 mb-4 flex items-center">
                        <i className="fas fa-users text-brand-500 mr-3"></i>
                        Products by Wedding Role
                    </h3>
                    {roleData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={roleData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis type="number" stroke="#666" style={{ fontSize: '12px' }} />
                                <YAxis dataKey="name" type="category" stroke="#666" style={{ fontSize: '12px' }} width={80} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px' }}
                                />
                                <Bar
                                    dataKey="count"
                                    fill="#8B4513"
                                    radius={[0, 8, 8, 0]}
                                    name="Products"
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="text-center text-gray-400 py-12">
                            <i className="fas fa-inbox text-4xl mb-3"></i>
                            <p>No role data available</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-green-500 to-green-400 rounded-lg p-6 text-white">
                    <i className="fas fa-chart-line text-3xl mb-3 opacity-80"></i>
                    <h4 className="text-sm uppercase tracking-wider mb-2 opacity-90">Avg Order Value</h4>
                    <p className="text-3xl font-bold">
                        ₹{revenueData.length > 0
                            ? Math.round(revenueData.reduce((sum, d) => sum + d.revenue, 0) / Math.max(revenueData.reduce((sum, d) => sum + d.orders, 0), 1)).toLocaleString('en-IN')
                            : '0'}
                    </p>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-blue-400 rounded-lg p-6 text-white">
                    <i className="fas fa-box text-3xl mb-3 opacity-80"></i>
                    <h4 className="text-sm uppercase tracking-wider mb-2 opacity-90">Total Categories</h4>
                    <p className="text-3xl font-bold">{categoryData.length}</p>
                </div>

                <div className="bg-gradient-to-br from-purple-500 to-purple-400 rounded-lg p-6 text-white">
                    <i className="fas fa-star text-3xl mb-3 opacity-80"></i>
                    <h4 className="text-sm uppercase tracking-wider mb-2 opacity-90">Wedding Roles</h4>
                    <p className="text-3xl font-bold">{roleData.length}</p>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
