"use client";

import React, { useState } from 'react';
import { Package, DollarSign, Clock, CheckCircle, Search, MoreVertical, Droplets } from 'lucide-react';

// Mock data to simulate the database
const initialOrders = [
    { id: 'ORD-7294', customer: 'Alice Johnson', date: '2026-06-12', items: 3, total: 65, status: 'Pending' },
    { id: 'ORD-3812', customer: 'Marcus Reed', date: '2026-06-12', items: 1, total: 25, status: 'Processing' },
    { id: 'ORD-9044', customer: 'Sarah Smith', date: '2026-06-11', items: 5, total: 110, status: 'Completed' },
    { id: 'ORD-1183', customer: 'David Chen', date: '2026-06-11', items: 2, total: 40, status: 'Completed' },
];

export default function AdminDashboard() {
    const [orders, setOrders] = useState(initialOrders);
    const [searchTerm, setSearchTerm] = useState('');

    // Calculate quick metrics
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const activeOrders = orders.filter(o => o.status !== 'Completed').length;

    const handleStatusChange = (orderId: string, newStatus: string) => {
        setOrders(orders.map(order =>
            order.id === orderId ? { ...order, status: newStatus } : order
        ));
    };

    const filteredOrders = orders.filter(order =>
        order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const StatusBadge = ({ status }: { status: string }) => {
        const styles = {
            Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            Processing: 'bg-blue-100 text-blue-800 border-blue-200',
            Completed: 'bg-green-100 text-green-800 border-green-200',
        }[status] || 'bg-slate-100 text-slate-800 border-slate-200';

        return (
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${styles}`}>
                {status}
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">

            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col hidden md:flex">
                <div className="p-6 flex items-center gap-2 text-white border-b border-slate-800">
                    <Droplets size={24} className="text-blue-500" />
                    <span className="text-xl font-bold tracking-tight">FreshFold Admin</span>
                </div>
                <nav className="p-4 flex-1 space-y-2">
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600/10 text-blue-400 rounded-xl font-medium transition">
                        <Package size={20} />
                        Orders
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl font-medium transition">
                        <DollarSign size={20} />
                        Finance
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl font-medium transition">
                        <Clock size={20} />
                        Schedule
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-auto">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                        <p className="text-slate-500 mt-1">Manage your laundry operations.</p>
                    </div>
                    <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
                        <Search size={18} className="text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search orders..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="outline-none text-sm w-48"
                        />
                    </div>
                </header>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                            <DollarSign size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Total Revenue</p>
                            <p className="text-2xl font-bold text-slate-900">${totalRevenue}</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                            <Package size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Active Orders</p>
                            <p className="text-2xl font-bold text-slate-900">{activeOrders}</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                            <CheckCircle size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Completed Today</p>
                            <p className="text-2xl font-bold text-slate-900">
                                {orders.filter(o => o.status === 'Completed').length}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Orders Table */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-200">
                        <h2 className="text-lg font-bold">Recent Orders</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-200">
                                    <th className="p-4 font-medium">Order ID</th>
                                    <th className="p-4 font-medium">Customer</th>
                                    <th className="p-4 font-medium">Date</th>
                                    <th className="p-4 font-medium">Amount</th>
                                    <th className="p-4 font-medium">Status</th>
                                    <th className="p-4 font-medium text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.length > 0 ? (
                                    filteredOrders.map((order) => (
                                        <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                                            <td className="p-4 font-medium text-slate-900">{order.id}</td>
                                            <td className="p-4">{order.customer}</td>
                                            <td className="p-4 text-slate-500">{order.date}</td>
                                            <td className="p-4 font-medium">${order.total}</td>
                                            <td className="p-4">
                                                <StatusBadge status={order.status} />
                                            </td>
                                            <td className="p-4 text-right relative group">
                                                <select
                                                    value={order.status}
                                                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                                    className="text-sm border border-slate-200 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="Processing">Processing</option>
                                                    <option value="Completed">Completed</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="p-8 text-center text-slate-500">
                                            No orders found matching your search.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </main>
        </div>
    );
}