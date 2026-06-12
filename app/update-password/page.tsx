"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Droplets, Lock, Eye, EyeOff, Check, AlertCircle, Loader2, X
} from 'lucide-react';

export default function UpdatePassword() {
    const router = useRouter();
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Toast Notification State
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    const [passwordValidations, setPasswordValidations] = useState({
        minLength: false,
        hasNumber: false,
    });

    // Real-time password validation
    useEffect(() => {
        setPasswordValidations({
            minLength: password.length >= 8,
            hasNumber: /\d/.test(password),
        });
    }, [password]);

    const showToast = (message: string, type: 'success' | 'error' = 'error') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 4000);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!passwordValidations.minLength || !passwordValidations.hasNumber) {
            showToast("Please meet all password requirements.", "error");
            return;
        }

        setIsLoading(true);

        try {
            // Supabase securely updates the password for the currently authenticated user
            const { error } = await supabase.auth.updateUser({
                password: password
            });

            if (error) throw error;

            showToast("Password updated successfully! Redirecting to login...", "success");

            // Redirect them to login so they can sign in with their new credentials
            setTimeout(() => {
                router.push('/login');
            }, 2000);

        } catch (error: any) {
            showToast(error.message || 'Failed to update password. Your link may have expired.', 'error');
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
                    src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?q=80&w=2000&auto=format&fit=crop"
                    alt="Aesthetic clean laundry details"
                    className="absolute inset-0 w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="relative z-10 flex flex-col justify-between p-12 h-full w-full">
                    <div className="flex items-center gap-2 text-white">
                        <Droplets size={32} strokeWidth={2.5} className="fill-blue-500 text-blue-500" />
                        <span className="text-2xl font-extrabold tracking-tight">FreshFold</span>
                    </div>
                    <div className="mb-12">
                        <div className="w-12 h-1.5 bg-blue-500 rounded-full mb-8"></div>
                        <h1 className="text-5xl font-black text-white mb-6 leading-[1.1]">
                            Secure your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                                account details.
                            </span>
                        </h1>
                        <p className="text-lg text-slate-300 font-medium leading-relaxed max-w-md">
                            Please create a strong, secure password to protect your payment details and laundry history.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side: Update Password Form */}
            <div className="w-full lg:w-1/2 flex flex-col relative justify-center px-8 sm:px-16 md:px-24 py-12 overflow-y-auto">

                <div className="w-full max-w-md mx-auto">
                    <div className="mb-10">
                        <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-2">
                            Set New Password
                        </h2>
                        <p className="text-slate-500">
                            Almost done! Enter your new password below.
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">New Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                    <Lock size={18} />
                                </div>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full border border-slate-200 rounded-xl pl-11 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm transition"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-700 transition"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Real-time Validation UI */}
                        <AnimatePresence>
                            {password.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: -5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2 text-xs"
                                >
                                    <p className="font-bold text-slate-600 mb-1">Password Requirements:</p>
                                    <div className="flex items-center gap-2">
                                        {passwordValidations.minLength ? <Check size={14} className="text-green-500" /> : <AlertCircle size={14} className="text-slate-400" />}
                                        <span className={passwordValidations.minLength ? "text-green-600 font-medium" : "text-slate-500"}>At least 8 characters</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {passwordValidations.hasNumber ? <Check size={14} className="text-green-500" /> : <AlertCircle size={14} className="text-slate-400" />}
                                        <span className={passwordValidations.hasNumber ? "text-green-600 font-medium" : "text-slate-500"}>Contains a number</span>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:bg-slate-900 disabled:hover:shadow-none mt-4"
                        >
                            {isLoading ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                'Save New Password'
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}