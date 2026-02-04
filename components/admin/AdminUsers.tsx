import React, { useState, useEffect } from 'react';
import { getUsers, FirestoreUser } from '../../services/userService';

const AdminUsers: React.FC = () => {
    const [users, setUsers] = useState<FirestoreUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string>('');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState<FirestoreUser | null>(null);

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        console.log('🔄 Loading users...');
        setLoading(true);
        setError('');
        try {
            const data = await getUsers();
            console.log('✅ Users loaded:', data);
            setUsers(data);
            if (data.length === 0) {
                setError('No users found. Please seed some users first from the Migration page.');
            }
        } catch (err) {
            console.error('❌ Error loading users:', err);
            setError('Error loading users. Check console for details.');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleBlock = async (uid: string, currentStatus: boolean) => {
        const { toggleUserBlock } = await import('../../services/userService');
        if (confirm(`Are you sure you want to ${currentStatus ? 'unblock' : 'block'} this user?`)) {
            await toggleUserBlock(uid, !currentStatus);
            loadUsers();
        }
    };

    const filteredUsers = users.filter(user =>
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.displayName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <i className="fas fa-spinner fa-spin text-4xl text-brand-500 mb-4"></i>
                    <p className="text-gray-500">Loading users...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
                <i className="fas fa-exclamation-triangle text-5xl text-yellow-500 mb-4"></i>
                <h3 className="text-xl font-serif text-yellow-900 mb-2">{error}</h3>
                <p className="text-yellow-700 mb-4">Go to Migration page and click "Seed Sample Users"</p>
                <button
                    onClick={loadUsers}
                    className="bg-brand-900 text-white px-6 py-2 rounded hover:bg-brand-500 transition-colors"
                >
                    <i className="fas fa-sync-alt mr-2"></i>
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-serif text-brand-900">Registered Users</h2>
                    <p className="text-sm text-gray-500 mt-1">{users.length} total users</p>
                </div>
                <button
                    onClick={loadUsers}
                    className="text-sm text-brand-500 hover:text-brand-900 flex items-center space-x-2"
                >
                    <i className="fas fa-sync-alt"></i>
                    <span>Refresh</span>
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                        <i className="fas fa-users text-2xl text-blue-600"></i>
                        <span className="text-xs text-gray-400 uppercase tracking-widest">Total Users</span>
                    </div>
                    <div className="text-3xl font-bold text-brand-900">{users.length}</div>
                </div>

                <div className="bg-white rounded-lg p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                        <i className="fas fa-user-check text-2xl text-green-600"></i>
                        <span className="text-xs text-gray-400 uppercase tracking-widest">Active</span>
                    </div>
                    <div className="text-3xl font-bold text-brand-900">
                        {users.filter(u => !u.isBlocked).length}
                    </div>
                </div>

                <div className="bg-white rounded-lg p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                        <i className="fas fa-user-slash text-2xl text-red-600"></i>
                        <span className="text-xs text-gray-400 uppercase tracking-widest">Blocked</span>
                    </div>
                    <div className="text-3xl font-bold text-brand-900">
                        {users.filter(u => u.isBlocked).length}
                    </div>
                </div>

                <div className="bg-white rounded-lg p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                        <i className="fas fa-calendar-day text-2xl text-purple-600"></i>
                        <span className="text-xs text-gray-400 uppercase tracking-widest">This Week</span>
                    </div>
                    <div className="text-3xl font-bold text-brand-900">
                        {users.filter(u => {
                            const weekAgo = new Date();
                            weekAgo.setDate(weekAgo.getDate() - 7);
                            return new Date(u.createdAt) > weekAgo;
                        }).length}
                    </div>
                </div>
            </div>

            {/* Search */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="relative">
                    <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                </div>
            </div>

            {/* Users Table */}
            {filteredUsers.length === 0 ? (
                <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                    <i className="fas fa-user-slash text-6xl text-gray-300 mb-4"></i>
                    <h3 className="text-xl font-serif text-gray-600 mb-2">No Users Found</h3>
                    <p className="text-gray-400">
                        {searchTerm ? 'Try a different search term' : 'Users will appear here when they sign up'}
                    </p>
                </div>
            ) : (
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        User
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Email
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Joined
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Last Login
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {filteredUsers.map(user => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center space-x-3">
                                                <img
                                                    src={user.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${user.displayName}`}
                                                    alt={user.displayName}
                                                    className="w-10 h-10 rounded-full"
                                                />
                                                <div>
                                                    <div className="text-sm font-medium text-brand-900">{user.displayName}</div>
                                                    <div className="text-xs text-gray-500">ID: {user.uid.slice(0, 8)}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {user.email}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {new Date(user.createdAt).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric'
                                            })}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {new Date(user.lastLogin).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short'
                                            })}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${user.isBlocked
                                                    ? 'bg-red-100 text-red-800'
                                                    : 'bg-green-100 text-green-800'
                                                }`}>
                                                {user.isBlocked ? 'Blocked' : 'Active'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                                            <button
                                                onClick={() => setSelectedUser(user)}
                                                className="text-brand-500 hover:text-brand-900 font-medium"
                                            >
                                                View
                                            </button>
                                            <button
                                                onClick={() => handleToggleBlock(user.uid, user.isBlocked || false)}
                                                className={`font-medium ${user.isBlocked
                                                        ? 'text-green-600 hover:text-green-900'
                                                        : 'text-red-600 hover:text-red-900'
                                                    }`}
                                            >
                                                {user.isBlocked ? 'Unblock' : 'Block'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* User Details Modal */}
            {selectedUser && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                            <h3 className="text-xl font-serif text-brand-900">User Details</h3>
                            <button onClick={() => setSelectedUser(null)} className="text-gray-400 hover:text-gray-600">
                                <i className="fas fa-times text-xl"></i>
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* User Info */}
                            <div className="flex items-center space-x-4">
                                <img
                                    src={selectedUser.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${selectedUser.displayName}`}
                                    alt={selectedUser.displayName}
                                    className="w-20 h-20 rounded-full border-4 border-brand-100"
                                />
                                <div>
                                    <h4 className="text-2xl font-serif text-brand-900">{selectedUser.displayName}</h4>
                                    <p className="text-gray-600">{selectedUser.email}</p>
                                    <span className={`inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full ${selectedUser.isBlocked
                                            ? 'bg-red-100 text-red-800'
                                            : 'bg-green-100 text-green-800'
                                        }`}>
                                        {selectedUser.isBlocked ? 'Blocked' : 'Active'}
                                    </span>
                                </div>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 rounded p-4">
                                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">User ID</p>
                                    <p className="font-mono text-sm">{selectedUser.uid}</p>
                                </div>
                                <div className="bg-gray-50 rounded p-4">
                                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Joined</p>
                                    <p className="text-sm">{new Date(selectedUser.createdAt).toLocaleDateString('en-IN', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}</p>
                                </div>
                                <div className="bg-gray-50 rounded p-4">
                                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Last Login</p>
                                    <p className="text-sm">{new Date(selectedUser.lastLogin).toLocaleDateString('en-IN', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}</p>
                                </div>
                                <div className="bg-gray-50 rounded p-4">
                                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Orders</p>
                                    <p className="text-2xl font-bold text-brand-900">{selectedUser.orderCount || 0}</p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-end space-x-3 pt-4 border-t">
                                <button
                                    onClick={() => setSelectedUser(null)}
                                    className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                                >
                                    Close
                                </button>
                                <button
                                    onClick={() => {
                                        handleToggleBlock(selectedUser.uid, selectedUser.isBlocked || false);
                                        setSelectedUser(null);
                                    }}
                                    className={`px-6 py-2 rounded transition-colors ${selectedUser.isBlocked
                                            ? 'bg-green-600 text-white hover:bg-green-700'
                                            : 'bg-red-600 text-white hover:bg-red-700'
                                        }`}
                                >
                                    {selectedUser.isBlocked ? 'Unblock User' : 'Block User'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminUsers;
