'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mic, Zap, Layout, ArrowRight, Play, Globe, Shield } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl backdrop-blur-sm hover:bg-zinc-900/80 transition-all group"
    >
        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-zinc-400 leading-relaxed">{description}</p>
    </motion.div>
);

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#09090b] text-white selection:bg-white/10 overflow-x-hidden">
            {/* Grid Background */}
            <div className="fixed inset-0 bg-grid-white pointer-events-none opacity-20" />

            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#09090b]/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center group-hover:scale-110 transition-transform">
                            <div className="w-2 h-2 bg-black rounded-full" />
                        </div>
                        <span className="font-bold text-xl tracking-tight">BrainDump</span>
                    </Link>
                    <div className="flex items-center gap-8">
                        <Link href="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                            Log In
                        </Link>
                        <Link href="/login" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-all border border-white">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-40 pb-20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-white/5 blur-[120px] rounded-full pointer-events-none animate-pulse" />

                <div className="max-w-7xl mx-auto px-6 text-center relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-400 mb-8"
                    >
                        <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                        Now powered by Groq & Llama 3
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-6xl md:text-8xl font-bold tracking-tight mb-8 text-gradient"
                    >
                        Think it. <br />
                        Board it.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed"
                    >
                        The voice-first productivity tool that turns your stream of consciousness into organized, actionable Kanban boards in seconds.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link href="/login" className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-2xl text-lg font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 group">
                            Start Dumping
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <button className="w-full sm:w-auto bg-zinc-900 border border-white/5 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-zinc-800 transition-all flex items-center justify-center gap-2">
                            <Play className="w-4 h-4 fill-current" />
                            Watch Demo
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FeatureCard
                        icon={Mic}
                        title="Voice First"
                        description="Hold space and speak freely. Our AI handles the noise and extracts the signal."
                        delay={0.1}
                    />
                    <FeatureCard
                        icon={Zap}
                        title="Instant Synthesis"
                        description="From spoken words to Kanban cards in under 2 seconds, powered by Groq's LPU architecture."
                        delay={0.2}
                    />
                    <FeatureCard
                        icon={Layout}
                        title="Focus Focused"
                        description="A minimal interface designed to get out of your way and keep you in the flow."
                        delay={0.3}
                    />
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-40 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto bg-gradient-to-b from-zinc-900 to-black border border-white/5 rounded-[48px] p-12 md:p-20 text-center relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to clear your mind?</h2>
                    <p className="text-zinc-400 mb-12 text-lg">Join 2,000+ creators who use BrainDump to organize their chaos.</p>
                    <Link href="/login" className="bg-white text-black px-10 py-5 rounded-3xl text-xl font-bold hover:bg-zinc-200 transition-all inline-flex items-center gap-3">
                        Join the waitlist
                        <ArrowRight className="w-6 h-6" />
                    </Link>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/5 py-12">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded bg-white flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-black rounded-full" />
                        </div>
                        <span className="font-bold tracking-tight">BrainDump</span>
                    </div>
                    <div className="flex gap-12 text-zinc-500 text-sm">
                        <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
                        <Link href="#" className="hover:text-white transition-colors">GitHub</Link>
                        <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                    </div>
                    <p className="text-zinc-600 text-sm">© 2026 BrainDump AI</p>
                </div>
            </footer>
        </div>
    );
}
