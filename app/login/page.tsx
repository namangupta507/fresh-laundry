"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Droplets, Mail, Lock, User, ArrowLeft,
    Eye, EyeOff, Check, AlertCircle, Loader2
} from 'lucide-react';

export default function Login() {
    const router = useRouter();
    const login = useAuthStore((state) => state.login);

    const [isRegistering, setIsRegistering] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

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

                const { data: authData, error: authError } = await supabase.auth.signUp({
                    email: formData.email,
                    password: formData.password,
                });

                if (authError) throw authError;

                if (authData.user) {
                    await supabase.from('profiles').insert([
                        { id: authData.user.id, full_name: formData.name, email: formData.email }
                    ]);
                    login({ id: authData.user.id, name: formData.name, email: formData.email });
                }
            } else {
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

                    login({
                        id: authData.user.id,
                        name: profile?.full_name || 'Customer',
                        email: formData.email
                    });
                }
            }
            router.push('/');
        } catch (error: any) {
            alert(error.message || 'An authentication error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex font-sans selection:bg-blue-200 bg-white">

            {/* Left Side: Image & Branding Banner (Hidden on Mobile) */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden">
                {/* Background Image */}
                <img
                    src="https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=2000&auto=format&fit=crop"
                    alt="Clean folded laundry"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

                {/* Content over image */}
                <div className="relative z-10 flex flex-col justify-between p-12 h-full w-full">

                    <div className="flex items-center gap-2 text-white">
                        <Droplets size={32} strokeWidth={2.5} className="fill-blue-500 text-blue-500" />
                        <span className="text-2xl font-extrabold tracking-tight">FreshFold</span>
                    </div>

                    {/* New Powerful Brand Phrase */}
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

                {/* Back Button */}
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

                    {/* Social SSO Buttons Placeholder */}
                    {/* <div className="grid grid-cols-2 gap-4 mb-8">
                        <button type="button" className="flex items-center justify-center gap-2 py-3 px-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-sm font-bold transition">
                            <svg className="w-4 h-4" viewBox="0 0 24 24">
                                <path fill="#EA4335" d="M12 5.04c1.64 0 3.12.56 4.28 1.67l3.2-3.2C17.52 1.58 14.96 1 12 1 7.35 1 3.42 3.66 1.48 7.54l3.76 2.92C6.12 6.96 8.84 5.04 12 5.04z" />
                                <path fill="#4285F4" d="M23.48 12.25c0-.82-.08-1.6-.22-2.36H12v4.47h6.44c-.28 1.47-1.11 2.71-2.36 3.55l3.66 2.84c2.14-1.98 3.38-4.89 3.38-8.5z" />
                                <path fill="#FBBC05" d="M5.24 14.78a6.974 6.974 0 0 1 0-4.16L1.48 7.7a11.936 11.936 0 0 0 0 9.2l3.76-2.12z" />
                                <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.92l-3.66-2.84c-1.1.74-2.52 1.18-4.3 1.18-3.16 0-5.88-1.92-6.84-4.84l-3.76 2.92C3.42 20.34 7.35 23 12 23z" />
                            </svg>
                            Google
                        </button>
                        <button type="button" className="flex items-center justify-center gap-2 py-3 px-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-sm font-bold transition">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.58 2.95-1.39z" />
                            </svg>
                            Apple
                        </button>
                    </div> */}

                    {/* <div className="relative flex py-2 items-center mb-8">
                        <div className="flex-grow border-t border-slate-200"></div>
                        <span className="flex-shrink mx-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Or continue with email</span>
                        <div className="flex-grow border-t border-slate-200"></div>
                    </div> */}

                    <form className="space-y-5" onSubmit={handleSubmit}>

                        {/* Animated Name Field */}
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

                        {/* Email Field */}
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

                        {/* Password Field */}
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-bold text-slate-700">Password</label>
                                {!isRegistering && (
                                    <button type="button" className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline">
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

                        {/* Real-time Validation for Registration */}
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
                            className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20 transition-all flex items-center justify-center gap-2 mt-4"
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