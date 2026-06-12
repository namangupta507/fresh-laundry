"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLaundryStore } from '@/store/useLaundryStore';
import { CheckCircle } from 'lucide-react';

export default function SuccessPage() {
    const router = useRouter();
    const clearCart = useLaundryStore((state) => state.clearCart);

    useEffect(() => {
        // Empty the user's basket as soon as they land on the success page
        clearCart();
    }, [clearCart]);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center font-sans text-slate-800 px-4 text-center">
            <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full border border-slate-100">
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle size={40} className="text-green-600" />
                    </div>
                </div>
                <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Payment Successful!</h1>
                <p className="text-slate-600 mb-8 leading-relaxed">
                    Thank you for choosing FreshFold. Your order has been confirmed, and your pickup is officially scheduled.
                </p>
                <button
                    onClick={() => router.push('/dashboard')}
                    className="w-full bg-blue-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-sm"
                >
                    View Order Dashboard
                </button>
            </div>
        </div>
    );
}