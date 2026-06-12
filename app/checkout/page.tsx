"use client";

import React, { useState } from 'react';
import { useLaundryStore } from '@/store/useLaundryStore';
import { useRouter } from 'next/navigation';
import { MapPin, Calendar, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

export default function Checkout() {
    const { cart, cartTotal, clearCart } = useLaundryStore();
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: '',
        address: '',
        date: '',
    });

    // Add a loading state
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // 1. First, save the initial "Pending" order to our database via our previous API
            // (Assuming you've updated your local backend to save this state!)

            // 2. Call the new Stripe checkout API
            const response = await fetch('/api/create-checkout-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    order: cart,
                    customerEmail: useAuthStore.getState().user?.email || 'guest@example.com'
                }),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();

            // 3. Redirect the user to the Stripe hosted checkout page
            if (data.url) {
                window.location.href = data.url;
            }

        } catch (error) {
            console.error('Error initiating payment:', error);
            alert('There was a problem starting your secure checkout. Please try again.');
            setIsSubmitting(false);
        }
    };
    // Redirect back if the cart is empty
    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
                <p className="text-xl text-slate-600 mb-4">Your basket is empty!</p>
                <button
                    onClick={() => router.push('/')}
                    className="bg-blue-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-blue-700 transition"
                >
                    Go Back Home
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800 py-12 px-8">
            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <button
                    onClick={() => router.push('/')}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-8 transition"
                >
                    <ArrowLeft size={20} />
                    <span>Back to Menu</span>
                </button>
                <h1 className="text-3xl font-extrabold mb-8">Secure Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Form Section */}
                    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
                        <h2 className="text-xl font-bold flex items-center gap-2 border-b border-slate-100 pb-4">
                            <MapPin className="text-blue-600" size={24} />
                            Pickup Details
                        </h2>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                onChange={handleInputChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Pickup/Delivery Address</label>
                            <textarea
                                name="address"
                                required
                                onChange={handleInputChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                                placeholder="123 Main St, Apt 4B"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                <Calendar size={18} className="text-slate-400" />
                                Preferred Pickup Date
                            </label>
                            <input
                                type="date"
                                name="date"
                                required
                                onChange={handleInputChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-colors mt-4"
                        >
                            {isSubmitting ? 'Processing...' : `Confirm Order • $${cartTotal()}`}
                        </button>
                    </form>

                    {/* Order Summary */}
                    <div>
                        <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-lg sticky top-8">
                            <h2 className="text-xl font-bold mb-6 border-b border-slate-700 pb-4">Order Summary</h2>

                            <div className="space-y-4 mb-8">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex justify-between items-center">
                                        <div>
                                            <p className="font-medium">{item.name}</p>
                                            <p className="text-sm text-slate-400">Qty: {item.quantity}</p>
                                        </div>
                                        <p className="font-bold">${item.price * item.quantity}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-slate-700 pt-6">
                                <div className="flex justify-between items-center mb-2 text-slate-300">
                                    <span>Subtotal</span>
                                    <span>${cartTotal()}</span>
                                </div>
                                <div className="flex justify-between items-center mb-6 text-slate-300">
                                    <span>Delivery Fee</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-bold">Total</span>
                                    <span className="text-3xl font-black text-blue-400">${cartTotal()}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}