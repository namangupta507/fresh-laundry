"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Droplets, Mail, Lock, User, ArrowLeft,
    Eye, EyeOff, Check, AlertCircle, Loader2, X
} from 'lucide-react';

export default function Login() {
    const router = useRouter();
    const login = useAuthStore((state) => state.login);

    const [isRegistering, setIsRegistering] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    // State for Toast Notification
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    const [passwordValidations, setPasswordValidations] = useState({
        minLength: false,
        hasNumber: false,
    });

    useEffect(() => {
        setPasswordValidations({
            minLength: formData.password.length >= 8,
            hasNumber: /\d/.test(formData.password),
        });
    }, [formData.password]);

    // Enhanced helper with auto-dismiss
    const showToast = (message: string, type: 'success' | 'error' = 'error') => {
        setToast({ message, type });
        // Auto-hide the toast after 3 seconds
        setTimeout(() => setToast(null), 3000);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            if (isRegistering) {
                if (!passwordValidations.minLength || !passwordValidations.hasNumber) {
                    throw new Error("Please meet all password requirements.");
                }

                // 1. Create the user in Supabase
                const { data: authData, error: authError } = await supabase.auth.signUp({
                    email: formData.email,
                    password: formData.password,
                });

                if (authError) throw authError;

                if (authData.user) {
                    await supabase.from('profiles').upsert([
                        { id: authData.user.id, full_name: formData.name, email: formData.email }
                    ]);

                    // Immediately log them into Zustand
                    login({ id: authData.user.id, name: formData.name, email: formData.email });

                    // Trigger success toast
                    showToast("Account created successfully! Redirecting...", "success");
                }
            } else {
                // Sign In Logic
                const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
                    email: formData.email,
                    password: formData.password,
                });

                if (authError) throw authError;

                if (authData.user) {
                    const { data: profile } = await supabase
                        .from('profiles')
                        .select('full_name')
                        .eq('id', authData.user.id)
                        .single();

                    // Now it is safe to load them into the Zustand store
                    login({
                        id: authData.user.id,
                        name: profile?.full_name || 'Customer',
                        email: formData.email
                    });

                    showToast("Successfully signed in! Redirecting...", "success");
                }
            }

            // Delay redirect slightly so they can see the success toast
            setTimeout(() => {
                router.push('/');
            }, 1500);

        } catch (error: any) {
            showToast(error.message || 'An authentication error occurred.', 'error');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex font-sans selection:bg-blue-200 bg-white relative">

            {/* Inline UI Toast Layer Container (Top Center) */}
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

            {/* Left Side: Image & Branding Banner (Hidden on Mobile) */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=2000&auto=format&fit=crop"
                    alt="Clean folded laundry"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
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
                            Elevating garment care <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                                to an art form.
                            </span>
                        </h1>
                        <p className="text-lg text-slate-300 font-medium leading-relaxed max-w-md">
                            Experience the perfect blend of premium dry cleaning, meticulous folding, and seamless door-to-door delivery. Reclaim your time, we'll handle the rest.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side: Form Container */}
            <div className="w-full lg:w-1/2 flex flex-col relative justify-center px-8 sm:px-16 md:px-24 py-12 overflow-y-auto">
                <button
                    onClick={() => router.push('/')}
                    className="absolute top-8 left-8 sm:left-16 md:left-24 flex items-center gap-2 text-slate-500 hover:text-slate-900 transition group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-bold">Back to home</span>
                </button>

                <div className="w-full max-w-md mx-auto mt-12">
                    <div className="mb-10">
                        <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-2">
                            {isRegistering ? 'Create your account' : 'Log in to your account'}
                        </h2>
                        <p className="text-slate-500">
                            {isRegistering ? 'Join thousands of users enjoying fresh laundry.' : 'Welcome back! Please enter your details.'}
                        </p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <AnimatePresence initial={false}>
                            {isRegistering && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                >
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                            <User size={18} />
                                        </div>
                                        <input
                                            type="text"
                                            name="name"
                                            required={isRegistering}
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm transition"
                                            placeholder="Alex Mercer"
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                    <Mail size={18} />
                                </div>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm transition"
                                    placeholder="name@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-bold text-slate-700">Password</label>
                                {!isRegistering && (
                                    <button
                                        type="button"
                                        onClick={() => router.push('/forgot-password')}
                                        className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
                                    >
                                        Forgot password?
                                    </button>
                                )}
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                    <Lock size={18} />
                                </div>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    required
                                    value={formData.password}
                                    onChange={handleInputChange}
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

                        <AnimatePresence>
                            {isRegistering && formData.password.length > 0 && (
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
                            className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20 transition-all flex items-center justify-center gap-2 mt-4"
                        >
                            {isLoading ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                isRegistering ? 'Create Account' : 'Sign In'
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-sm text-slate-500">
                            {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
                            <button
                                onClick={() => {
                                    setIsRegistering(!isRegistering);
                                    setFormData({ name: '', email: '', password: '' });
                                }}
                                className="font-bold text-blue-600 hover:text-blue-700 hover:underline transition"
                            >
                                {isRegistering ? 'Log in' : 'Sign up'}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}