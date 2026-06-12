"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLaundryStore } from '@/store/useLaundryStore';
import { useAuthStore } from '@/store/useAuthStore';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
  Shirt, Droplets, Wind, ShoppingBasket, Trash2,
  CheckCircle2, Clock, Truck, Star, ArrowRight, Sparkles, X, ShieldCheck, Zap, Menu,
  Check, AlertCircle // <-- Add these two
} from 'lucide-react';

const services = [
  { id: '1', name: 'Wash & Fold', price: 15, icon: 'Droplets', desc: 'Everyday laundry, perfectly folded and color-sorted.', badge: 'Most Popular' },
  { id: '2', name: 'Dry Cleaning', price: 25, icon: 'Shirt', desc: 'Premium chemical-free care for delicate fabrics.', badge: '' },
  { id: '3', name: 'Iron & Press', price: 10, icon: 'Wind', desc: 'Crisp, wrinkle-free perfection for your workwear.', badge: '' },
  { id: '4', name: 'Bedding & Linens', price: 30, icon: 'Wind', desc: 'Deep cleaning for sheets, duvets, and comforters.', badge: '' },
  { id: '5', name: 'Eco-Wash', price: 18, icon: 'Droplets', desc: 'Cold water wash with 100% plant-based detergents.', badge: 'Eco-Friendly' },
  { id: '6', name: 'Shoe Cleaning', price: 20, icon: 'Shirt', desc: 'Detail-oriented refresh for your favorite sneakers.', badge: '' },
];

const steps = [
  { icon: <Clock className="text-blue-600" size={24} />, title: 'Schedule a Pickup', desc: 'Choose a time that works for you. We are available 7 days a week.' },
  { icon: <Truck className="text-blue-600" size={24} />, title: 'We Collect & Clean', desc: 'Our concierge picks up your bags and takes them to our premium facility.' },
  { icon: <CheckCircle2 className="text-blue-600" size={24} />, title: 'Fresh Delivery', desc: 'Clothes are returned crisp, folded, and ready to wear within 24 hours.' },
];

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function LaundryHome() {
  const router = useRouter();
  const { cart, addToCart, removeFromCart, cartTotal } = useLaundryStore();
  const { user, isAuthenticated, logout } = useAuthStore();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobile Menu State
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddToCart = (service: any) => {
    addToCart(service);
    setIsCartOpen(true);
  };

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false); // Close mobile menu on click
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const IconRenderer = ({ name, size = 24 }: { name: string, size?: number }) => {
    switch (name) {
      case 'Droplets': return <Droplets size={size} />;
      case 'Shirt': return <Shirt size={size} />;
      case 'Wind': return <Wind size={size} />;
      default: return <CheckCircle2 size={size} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 selection:bg-blue-200 overflow-hidden">
      {/* --- ADD TOAST UI BLOCK HERE --- */}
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
      {/* -------------------------------- */}
      {/* Slide-over Cart */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60]"
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <ShoppingBasket size={24} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900">Your Basket</h2>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <ShoppingBasket size={32} className="text-slate-300" />
                    </div>
                    <p className="font-medium text-lg text-slate-500">Your basket is empty</p>
                    <button onClick={() => setIsCartOpen(false)} className="mt-8 text-blue-600 font-bold hover:underline">
                      Browse Services
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map((item) => (
                      <motion.div layout key={item.id} className="flex justify-between items-center group">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-500 border border-slate-100">
                            <IconRenderer name={item.icon} size={20} />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{item.name}</p>
                            <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <p className="font-bold text-slate-900 text-lg">${item.price * item.quantity}</p>
                          <button onClick={() => removeFromCart(item.id)} className="w-8 h-8 flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-slate-100 bg-slate-50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-bold text-slate-500">Subtotal</span>
                  <span className="text-3xl font-black text-slate-900">${cartTotal()}</span>
                </div>
                <button
                  disabled={cart.length === 0}
                  onClick={() => router.push('/checkout')}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  Go to Checkout <ArrowRight size={20} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Navbar Layout Updates */}
      <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-blue-600">
            <Droplets size={32} strokeWidth={2.5} className="fill-blue-100" />
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">FreshFold</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
            <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600 mr-4">
              <button onClick={() => scrollToSection('how-it-works')} className="hover:text-blue-600 transition">How it Works</button>
              <button onClick={() => scrollToSection('services')} className="hover:text-blue-600 transition">Services</button>
            </div>

            <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-slate-600 hover:text-blue-600 transition-colors">
              <ShoppingBasket size={24} />
              {cartItemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
                >
                  {cartItemCount}
                </motion.span>
              )}
            </button>

            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-4 border-l border-slate-200 pl-4 md:pl-6">
                <span onClick={() => router.push('/dashboard')} className="text-sm font-medium text-slate-600 cursor-pointer hover:text-blue-600 transition">
                  Hi, <span className="font-bold text-slate-900">{user?.name.split(' ')[0]}</span>
                </span>
                <button onClick={() => {
                  logout();
                  showToast("Successfully logged out.", "success");
                }} className="text-sm text-slate-400 hover:text-red-500 transition">Log out</button>
              </div>
            ) : (
              <button onClick={() => router.push('/login')} className="hidden sm:block bg-slate-900 text-white px-5 sm:px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300">
                Sign In
              </button>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-slate-600 hover:text-blue-600 md:hidden transition-colors"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Responsive Mobile Slide-Down Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-100 bg-white px-6 py-4 space-y-4 shadow-inner"
            >
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left font-semibold text-slate-600 py-2 hover:text-blue-600 transition">How it Works</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left font-semibold text-slate-600 py-2 hover:text-blue-600 transition">Services</button>
              <div className="border-t border-slate-100 pt-4">
                {isAuthenticated ? (
                  <div className="space-y-4">
                    <p onClick={() => router.push('/dashboard')} className="font-semibold text-slate-800 cursor-pointer">
                      Dashboard: <span className="text-blue-600">{user?.name}</span>
                    </p>
                    <button
                      onClick={() => {
                        logout();
                        setIsMenuOpen(false); // Close the mobile menu
                        showToast("Successfully logged out.", "success");
                      }}
                      className="w-full text-center py-3 bg-slate-100 text-red-600 font-bold rounded-xl text-sm"
                    >
                      Log Out
                    </button>
                  </div>
                ) : (
                  <button onClick={() => router.push('/login')} className="w-full text-center py-3 bg-slate-900 text-white font-bold rounded-xl text-sm">
                    Sign In
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 sm:pt-40 lg:pt-48 pb-20 sm:pb-28 lg:pb-32 w-full min-h-[95vh] flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay loop muted playsInline
            className="w-full h-full object-cover opacity-70 scale-105"
            src="hero-video2.mp4"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/80 via-[#F8FAFC]/60 to-[#F8FAFC] backdrop-blur-[4px]"></div>
        </div>

        {/* Floating elements remain constrained to large viewports */}
        <motion.div
          animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="absolute hidden xl:flex top-40 left-12 bg-white/90 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-2xl p-4 items-center gap-4 border border-white -rotate-6 z-10"
        >
          <div className="bg-blue-50 p-2.5 rounded-xl text-blue-600"><Wind size={24} /></div>
          <div className="text-left">
            <p className="font-black text-slate-900">Expertly Pressed</p>
            <p className="text-xs text-slate-500 font-medium">Wrinkle-free finish</p>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute hidden xl:flex bottom-40 right-12 bg-white/90 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-2xl p-4 items-center gap-4 border border-white rotate-6 z-10"
        >
          <div className="bg-cyan-50 p-2.5 rounded-xl text-cyan-600"><Zap size={24} className="fill-cyan-500" /></div>
          <div className="text-left">
            <p className="font-black text-slate-900">24h Turnaround</p>
            <p className="text-xs text-slate-500 font-medium">Next day delivery</p>
          </div>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="relative z-20 flex flex-col items-center max-w-4xl px-4 sm:px-6">
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-white/80 backdrop-blur-md border border-white text-slate-700 text-xs sm:text-sm font-bold mb-6 sm:mb-8 shadow-sm">
            <Sparkles size={16} className="text-blue-500" />
            <span>Voted #1 Premium Garment Care in 2026</span>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-6xl lg:text-[6rem] font-black text-slate-900 mb-6 sm:mb-8 tracking-tight leading-[1.1] sm:leading-[1.05]">
            Laundry day, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400">
              done in one tap.
            </span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg sm:text-xl md:text-2xl text-slate-600 mb-8 sm:mb-12 max-w-2xl leading-relaxed font-medium">
            Experience the perfect blend of premium dry cleaning, meticulous folding, and seamless door-to-door delivery.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button onClick={() => scrollToSection('services')} className="w-full sm:w-auto bg-slate-900 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-3 group">
              Schedule your Pickup <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => scrollToSection('how-it-works')} className="w-full sm:w-auto bg-white/90 backdrop-blur-md text-slate-700 border border-slate-200 px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-slate-50 transition-colors text-center shadow-sm">
              See How It Works
            </button>
          </motion.div>
        </motion.div>
      </header>

      {/* Trust Banner - Fixed Divider Wrapping for Mobile layouts */}
      <div className="bg-slate-900 text-white py-8 sm:py-10 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 text-center md:divide-x md:divide-slate-800">
          <div className="px-2"><p className="text-2xl sm:text-3xl font-black text-blue-400">24h</p><p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Turnaround Time</p></div>
          <div className="px-2"><p className="text-2xl sm:text-3xl font-black text-blue-400">10k+</p><p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Happy Customers</p></div>
          <div className="px-2"><p className="text-2xl sm:text-3xl font-black text-blue-400">Eco</p><p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Friendly Products</p></div>
          <div className="px-2"><p className="text-2xl sm:text-3xl font-black text-blue-400">100%</p><p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Quality Guarantee</p></div>
        </div>
      </div>

      {/* "How it Works" Section */}
      <section id="how-it-works" className="py-16 sm:py-24 bg-white scroll-mt-20 overflow-hidden relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} className="order-2 lg:order-1 relative h-[300px] sm:h-[400px] lg:h-[500px] rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl">
            <img
              src="banner1.avif"
              alt="Perfectly folded laundry stack"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="order-1 lg:order-2">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-black text-slate-900 mb-4">How FreshFold Works</motion.h2>
            <motion.p variants={fadeInUp} className="text-base sm:text-lg text-slate-500 mb-8 sm:mb-10">We've streamlined the laundry process so you don't have to lift a finger. Experience true convenience.</motion.p>

            <div className="space-y-6 sm:space-y-8">
              {steps.map((step, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="flex gap-4 sm:gap-6">
                  <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2 text-slate-900">{step.title}</h3>
                    <p className="text-sm sm:text-base text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="bg-slate-50 py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4">Our Premium Services</h2>
            <p className="text-base sm:text-xl text-slate-500 max-w-2xl mx-auto">Select the treatments your garments need. We handle everything with expert care.</p>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {services.map((service) => (
              <motion.div key={service.id} variants={fadeInUp} className="relative bg-white p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group overflow-hidden">

                {service.badge && (
                  <div className={`absolute top-4 sm:top-6 right-4 sm:right-6 px-3 py-1 text-xs font-bold rounded-full ${service.badge === 'Eco-Friendly' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {service.badge}
                  </div>
                )}

                <div>
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-slate-50 to-slate-100 text-slate-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all duration-300">
                    <IconRenderer name={service.icon} size={30} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-slate-900">{service.name}</h3>
                  <p className="text-sm sm:text-base text-slate-500 mb-4 sm:mb-6 leading-relaxed">{service.desc}</p>
                  <p className="text-slate-900 font-black mb-6 sm:mb-8 text-xl sm:text-2xl">${service.price} <span className="text-slate-400 text-sm font-medium">/ bag</span></p>
                </div>
                <button
                  onClick={() => handleAddToCart(service)}
                  className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-slate-900/10 hover:shadow-blue-600/20 text-sm sm:text-base"
                >
                  Add to Basket
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Full-Width Promotional CTA Banner */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="banner2.avif"
            alt="Bright clean bedding"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/80 mix-blend-multiply"></div>
        </div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="relative z-10 text-center text-white max-w-4xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black mb-4 sm:mb-6 leading-tight">Ready for a laundry-free life?</h2>
          <p className="text-base sm:text-lg lg:text-xl text-slate-200 mb-8 sm:mb-10 font-medium max-w-2xl mx-auto">
            Join thousands of people who have already outsourced their laundry day. Schedule your first pickup in less than 60 seconds and reclaim your time.
          </p>
          <button
            onClick={() => scrollToSection('services')}
            className="w-full sm:w-auto bg-white text-blue-600 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-blue-50 hover:shadow-xl hover:-translate-y-1 transition-all inline-flex items-center justify-center gap-2"
          >
            Get Started Now <ArrowRight size={20} />
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-10 sm:py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-slate-900">
            <Droplets size={24} strokeWidth={2.5} className="fill-blue-500 text-blue-500" />
            <span className="text-xl font-extrabold">FreshFold</span>
          </div>
          <div className="flex gap-6 text-sm font-bold text-slate-400">
            <a href="#" className="hover:text-slate-900 transition">Terms</a>
            <a href="#" className="hover:text-slate-900 transition">Privacy</a>
            <a href="#" className="hover:text-slate-900 transition">Contact</a>
          </div>
          <p className="text-slate-400 text-sm font-medium text-center md:text-right">© 2026 FreshFold Laundry. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}