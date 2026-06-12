"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Droplets, Mail, ArrowLeft,
    Check, AlertCircle, Loader2, X
} from 'lucide-react';

export default function ForgotPassword() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Toast Notification State
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    const showToast = (message: string, type: 'success' | 'error' = 'error') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 4000);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Supabase password reset trigger
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                // This redirects the user back to your app after clicking the email link
                redirectTo: `${window.location.origin}/update-password`,
            });

            if (error) throw error;

            setIsSubmitted(true);
            showToast("Reset link sent! Please check your inbox.", "success");

        } catch (error: any) {
            showToast(error.message || 'Failed to send reset link. Please try again.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex font-sans selection:bg-blue-200 bg-white relative">

            {/* Custom Toast Layer (Top Center) */}
            <AnimatePresence>
                {toast && (
                    <motion.div
                        initial={{ opacity: 0, y: -50, scale: 0.9, x: "-50%" }}
                        animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
                        exit={{ opacity: 0, y: -20, scale: 0.9, x: "-50%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 350 }}
                        className={`fixed top-8 left-1/2 z-[100] flex items-center gap-3 px-5 py-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-md border w-[calc(100%-2rem)] sm:w-auto sm:min-w-[380px] justify-between ${toast.type === 'error'
                            ? 'bg-red-50/95 border-red-200 text-red-900'
                            : 'bg-green-50/95 border-green-200 text-green-900'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            {toast.type === 'error' ? (
                                <AlertCircle size={20} className="text-red-600 flex-shrink-0" />
                            ) : (
                                <Check size={20} className="text-green-600 flex-shrink-0" />
                            )}
                            <p className="text-sm font-bold tracking-tight">{toast.message}</p>
                        </div>
                        <button
                            onClick={() => setToast(null)}
                            className="p-1 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-black/5 transition-colors"
                        >
                            <X size={16} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Left Side: Branding Banner (Hidden on Mobile) */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=2000&auto=format&fit=crop"
                    alt="Aesthetic clean laundry"
                    className="absolute inset-0 w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="relative z-10 flex flex-col justify-between p-12 h-full w-full">
                    <div className="flex items-center gap-2 text-white cursor-pointer" onClick={() => router.push('/')}>
                        <Droplets size={32} strokeWidth={2.5} className="fill-blue-500 text-blue-500" />
                        <span className="text-2xl font-extrabold tracking-tight">FreshFold</span>
                    </div>
                    <div className="mb-12">
                        <div className="w-12 h-1.5 bg-blue-500 rounded-full mb-8"></div>
                        <h1 className="text-5xl font-black text-white mb-6 leading-[1.1]">
                            Don't worry, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                                we've got you.
                            </span>
                        </h1>
                        <p className="text-lg text-slate-300 font-medium leading-relaxed max-w-md">
                            It happens to the best of us. Let's get your account recovered securely so you can get back to a laundry-free life.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side: Recovery Form */}
            <div className="w-full lg:w-1/2 flex flex-col relative justify-center px-8 sm:px-16 md:px-24 py-12 overflow-y-auto">
                <button
                    onClick={() => router.push('/login')}
                    className="absolute top-8 left-8 sm:left-16 md:left-24 flex items-center gap-2 text-slate-500 hover:text-slate-900 transition group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-bold">Back to login</span>
                </button>

                <div className="w-full max-w-md mx-auto mt-12">
                    <div className="mb-10">
                        <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-2">
                            Reset Password
                        </h2>
                        <p className="text-slate-500">
                            Enter the email address associated with your account and we'll send you a secure reset link.
                        </p>
                    </div>

                    {!isSubmitted ? (
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                        <Mail size={18} />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm transition"
                                        placeholder="name@example.com"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || !email}
                                className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:bg-slate-900 disabled:hover:shadow-none"
                            >
                                {isLoading ? (
                                    <Loader2 size={18} className="animate-spin" />
                                ) : (
                                    'Send Reset Link'
                                )}
                            </button>
                        </form>
                    ) : (
                        // Success State UI
                        <motion.div
                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                            className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-center"
                        >
                            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Mail size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Check your inbox</h3>
                            <p className="text-slate-600 text-sm mb-6">
                                We've sent a password reset link to <span className="font-bold text-slate-900">{email}</span>.
                            </p>
                            <button
                                onClick={() => setIsSubmitted(false)}
                                className="text-sm font-bold text-blue-600 hover:underline"
                            >
                                Try another email address
                            </button>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}