import React, { useState, useEffect } from 'react';
import { getOrders, updateOrderStatus, Order } from '../../services/firestoreService';

const AdminOrders: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        setLoading(true);
        const data = await getOrders();
        setOrders(data);
        setLoading(false);
    };

    const handleStatusChange = async (orderId: string, newStatus: Order['status']) => {
        await updateOrderStatus(orderId, newStatus);
        loadOrders();
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'delivered': return 'bg-green-100 text-green-800';
            case 'shipped': return 'bg-blue-100 text-blue-800';
            case 'confirmed': return 'bg-purple-100 text-purple-800';
            default: return 'bg-yellow-100 text-yellow-800';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <i className="fas fa-spinner fa-spin text-4xl text-brand-500 mb-4"></i>
                    <p className="text-gray-500">Loading orders...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-serif text-brand-900">Orders</h2>
                    <p className="text-sm text-gray-500 mt-1">{orders.length} total orders</p>
                </div>
            </div>

            {/* Orders Table */}
            {orders.length === 0 ? (
                <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                    <i className="fas fa-inbox text-6xl text-gray-300 mb-4"></i>
                    <h3 className="text-xl font-serif text-gray-600 mb-2">No Orders Yet</h3>
                    <p className="text-gray-400">Orders will appear here when customers make purchases</p>
                </div>
            ) : (
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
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
                                        Contact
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
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {orders.map(order => (
                                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-600">
                                            #{order.id.slice(0, 8)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-brand-900">{order.customerName}</div>
                                            <div className="text-xs text-gray-500">{order.customerEmail}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {order.customerPhone}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {order.items.length} item(s)
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-brand-900">
                                            ₹{order.total.toLocaleString('en-IN')}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <select
                                                value={order.status}
                                                onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                                                className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)} border-0 cursor-pointer`}
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="confirmed">Confirmed</option>
                                                <option value="shipped">Shipped</option>
                                                <option value="delivered">Delivered</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(order.timestamp).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric'
                                            })}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <button
                                                onClick={() => setSelectedOrder(order)}
                                                className="text-brand-500 hover:text-brand-900 font-medium"
                                            >
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Order Details Modal */}
            {selectedOrder && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                            <h3 className="text-xl font-serif text-brand-900">
                                Order #{selectedOrder.id.slice(0, 8)}
                            </h3>
                            <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-600">
                                <i className="fas fa-times text-xl"></i>
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Customer Info */}
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-3">Customer Information</h4>
                                <div className="bg-gray-50 rounded p-4 space-y-2">
                                    <p><span className="font-medium">Name:</span> {selectedOrder.customerName}</p>
                                    <p><span className="font-medium">Email:</span> {selectedOrder.customerEmail}</p>
                                    <p><span className="font-medium">Phone:</span> {selectedOrder.customerPhone}</p>
                                    <p><span className="font-medium">Address:</span> {selectedOrder.shippingAddress}</p>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-3">Order Items</h4>
                                <div className="border border-gray-200 rounded overflow-hidden">
                                    {selectedOrder.items.map((item, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-4 border-b border-gray-200 last:border-b-0">
                                            <div>
                                                <p className="font-medium text-brand-900">{item.productName}</p>
                                                <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                                            </div>
                                            <p className="font-semibold text-brand-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="bg-brand-50 rounded p-4 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Subtotal</span>
                                    <span>₹{selectedOrder.total.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between font-bold text-lg text-brand-900 pt-2 border-t border-brand-200">
                                    <span>Total</span>
                                    <span>₹{selectedOrder.total.toLocaleString('en-IN')}</span>
                                </div>
                            </div>

                            {/* Order Status */}
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-3">Order Status</h4>
                                <select
                                    value={selectedOrder.status}
                                    onChange={(e) => {
                                        handleStatusChange(selectedOrder.id, e.target.value as Order['status']);
                                        setSelectedOrder(null);
                                    }}
                                    className="w-full border border-gray-300 rounded px-4 py-2"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="shipped">Shipped</option>
                                    <option value="delivered">Delivered</option>
                                </select>
                            </div>

                            {/* Order Date */}
                            <div className="text-sm text-gray-500">
                                Order placed on {new Date(selectedOrder.timestamp).toLocaleDateString('en-IN', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;
