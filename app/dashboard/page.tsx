"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { Package, Clock, CheckCircle2, ArrowRight, Settings, MapPin } from 'lucide-react';

// Mock data specific to a customer
const mockCustomerOrders = [
    { id: 'ORD-8821', date: '2026-06-10', items: 2, total: 40, status: 'Processing', expectedDelivery: 'Tomorrow, 5:00 PM' },
    { id: 'ORD-7102', date: '2026-05-28', items: 4, total: 85, status: 'Completed', expectedDelivery: 'Delivered' },
    { id: 'ORD-5539', date: '2026-05-15', items: 1, total: 25, status: 'Completed', expectedDelivery: 'Delivered' },
];

export default function CustomerDashboard() {
    const router = useRouter();
    const { user, isAuthenticated } = useAuthStore();
    const [mounted, setMounted] = useState(false);

    // Prevent hydration mismatch by ensuring component is mounted before rendering auth-dependent UI
    useEffect(() => {
        setMounted(true);
    }, []);

    // Redirect if not logged in
    useEffect(() => {
        if (mounted && !isAuthenticated) {
            router.push('/login');
        }
    }, [mounted, isAuthenticated, router]);

    if (!mounted || !isAuthenticated) return null; // Or a loading spinner

    const activeOrder = mockCustomerOrders.find(o => o.status !== 'Completed');
    const pastOrders = mockCustomerOrders.filter(o => o.status === 'Completed');

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800">

            {/* Simple Header */}
            <header className="bg-white border-b border-slate-200 px-8 py-6 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-extrabold text-slate-900">Welcome back, {user?.name.split(' ')[0]}</h1>
                        <p className="text-slate-500 text-sm mt-1">Manage your laundry orders and account settings.</p>
                    </div>
                    <button
                        onClick={() => router.push('/')}
                        className="text-blue-600 font-medium hover:text-blue-700 transition"
                    >
                        New Pickup
                    </button>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Active Order Tracker */}
                    <section>
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Clock className="text-blue-600" size={24} />
                            In Progress
                        </h2>

                        {activeOrder ? (
                            <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-md">
                                <div className="flex justify-between items-start mb-6 border-b border-blue-500 pb-4">
                                    <div>
                                        <p className="text-blue-200 text-sm mb-1">Order {activeOrder.id}</p>
                                        <h3 className="text-2xl font-bold">{activeOrder.status}</h3>
                                    </div>
                                    <Package size={32} className="text-blue-300" />
                                </div>

                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-blue-200 text-sm">Expected Delivery</p>
                                        <p className="font-semibold text-lg">{activeOrder.expectedDelivery}</p>
                                    </div>
                                    <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium text-sm hover:bg-blue-50 transition">
                                        Track Driver
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center shadow-sm">
                                <Package size={40} className="text-slate-300 mx-auto mb-3" />
                                <p className="text-slate-600 font-medium">No active orders right now.</p>
                                <button
                                    onClick={() => router.push('/')}
                                    className="mt-4 text-blue-600 font-medium hover:underline"
                                >
                                    Schedule your next pickup
                                </button>
                            </div>
                        )}
                    </section>

                    {/* Order History */}
                    <section>
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <CheckCircle2 className="text-slate-400" size={24} />
                            Past Orders
                        </h2>

                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            {pastOrders.map((order, index) => (
                                <div
                                    key={order.id}
                                    className={`p-6 flex items-center justify-between hover:bg-slate-50 transition cursor-pointer ${index !== pastOrders.length - 1 ? 'border-b border-slate-100' : ''
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500">
                                            <Package size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900">{order.date}</p>
                                            <p className="text-sm text-slate-500">{order.items} bags • ${order.total}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                            Delivered
                                        </span>
                                        <ArrowRight size={18} className="text-slate-400" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                </div>

                {/* Sidebar Settings */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <Settings size={20} className="text-slate-400" />
                            Account Details
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <p className="text-sm text-slate-500">Name</p>
                                <p className="font-medium">{user?.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Email</p>
                                <p className="font-medium">{user?.email}</p>
                            </div>
                            <button className="text-blue-600 text-sm font-medium hover:underline mt-2">
                                Edit Profile
                            </button>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <MapPin size={20} className="text-slate-400" />
                            Saved Addresses
                        </h3>
                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl mb-3">
                            <p className="text-sm font-medium">Home</p>
                            <p className="text-sm text-slate-500 mt-1">123 Laundry Lane, Apt 4B<br />New York, NY 10001</p>
                        </div>
                        <button className="w-full py-2 border-2 border-dashed border-slate-200 text-slate-500 rounded-xl font-medium text-sm hover:border-slate-300 hover:text-slate-600 transition">
                            + Add New Address
                        </button>
                    </div>
                </div>

            </main>
        </div>
    );
}