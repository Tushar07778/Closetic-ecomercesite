import React, { useState, useEffect } from 'react';
import { getInquiries, markInquiryAsRead, Inquiry } from '../../services/firestoreService';

const AdminInquiries: React.FC = () => {
    const [inquiries, setInquiries] = useState<Inquiry[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

    useEffect(() => {
        loadInquiries();
    }, []);

    const loadInquiries = async () => {
        setLoading(true);
        const data = await getInquiries();
        setInquiries(data);
        setLoading(false);
    };

    const handleMarkAsRead = async (inquiryId: string) => {
        await markInquiryAsRead(inquiryId);
        loadInquiries();
        setSelectedInquiry(null);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <i className="fas fa-spinner fa-spin text-4xl text-brand-500 mb-4"></i>
                    <p className="text-gray-500">Loading inquiries...</p>
                </div>
            </div>
        );
    }

    const unreadCount = inquiries.filter(i => !i.isRead).length;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-serif text-brand-900">Customer Inquiries</h2>
                    <p className="text-sm text-gray-500 mt-1">
                        {inquiries.length} total inquiries · {unreadCount} unread
                    </p>
                </div>
            </div>

            {/* Inquiries List */}
            {inquiries.length === 0 ? (
                <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                    <i className="fas fa-envelope text-6xl text-gray-300 mb-4"></i>
                    <h3 className="text-xl font-serif text-gray-600 mb-2">No Inquiries Yet</h3>
                    <p className="text-gray-400">Customer inquiries from the contact form will appear here</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {inquiries.map(inquiry => (
                        <div
                            key={inquiry.id}
                            className={`bg-white rounded-lg border ${inquiry.isRead ? 'border-gray-200' : 'border-brand-500 shadow-md'
                                } overflow-hidden hover:shadow-lg transition-shadow cursor-pointer`}
                            onClick={() => setSelectedInquiry(inquiry)}
                        >
                            <div className="p-6">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <h3 className="font-semibold text-brand-900">{inquiry.name}</h3>
                                            {!inquiry.isRead && (
                                                <span className="bg-brand-500 text-white text-xs px-2 py-1 rounded">New</span>
                                            )}
                                        </div>
                                        <p className="text-sm text-gray-600 mb-2">{inquiry.email}</p>
                                        <p className="text-gray-700 line-clamp-2">{inquiry.message}</p>
                                    </div>
                                    <div className="text-right ml-4">
                                        <p className="text-xs text-gray-500">
                                            {new Date(inquiry.timestamp).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short'
                                            })}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {new Date(inquiry.timestamp).toLocaleTimeString('en-IN', {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Inquiry Details Modal */}
            {selectedInquiry && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                            <h3 className="text-xl font-serif text-brand-900">Inquiry Details</h3>
                            <button onClick={() => setSelectedInquiry(null)} className="text-gray-400 hover:text-gray-600">
                                <i className="fas fa-times text-xl"></i>
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* From Info */}
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-3">From</h4>
                                <div className="bg-gray-50 rounded p-4 space-y-2">
                                    <p className="text-lg font-semibold text-brand-900">{selectedInquiry.name}</p>
                                    <div className="flex items-center space-x-2 text-gray-600">
                                        <i className="fas fa-envelope text-sm"></i>
                                        <a href={`mailto:${selectedInquiry.email}`} className="hover:text-brand-500">
                                            {selectedInquiry.email}
                                        </a>
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        Sent on {new Date(selectedInquiry.timestamp).toLocaleDateString('en-IN', {
                                            weekday: 'long',
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </p>
                                </div>
                            </div>

                            {/* Message */}
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-3">Message</h4>
                                <div className="bg-white border border-gray-200 rounded p-4">
                                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{selectedInquiry.message}</p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                <a
                                    href={`mailto:${selectedInquiry.email}?subject=Re: Your inquiry to Closétic&body=Dear ${selectedInquiry.name},%0D%0A%0D%0AThank you for contacting Closétic.%0D%0A%0D%0A`}
                                    className="bg-brand-900 text-white px-6 py-2 rounded hover:bg-brand-500 transition-colors inline-flex items-center space-x-2"
                                >
                                    <i className="fas fa-reply"></i>
                                    <span>Reply via Email</span>
                                </a>

                                {!selectedInquiry.isRead && (
                                    <button
                                        onClick={() => handleMarkAsRead(selectedInquiry.id)}
                                        className="text-gray-600 hover:text-brand-500 text-sm flex items-center space-x-2"
                                    >
                                        <i className="fas fa-check"></i>
                                        <span>Mark as Read</span>
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminInquiries;
