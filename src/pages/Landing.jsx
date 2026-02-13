import React from 'react';
import { Link } from 'react-router-dom';
import { Play, TrendingUp, Users } from 'lucide-react';
import VideoGrid from '../components/VideoGrid';

export default function Landing() {
    return (
        <div className="flex flex-col min-h-screen bg-bg-secondary font-sans text-text-primary">
            {/* Navbar */}
            <nav className="w-full bg-white border-b border-border sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex-shrink-0 flex items-center gap-2">
                            <div className="w-8 h-8 bg-brand rounded-md flex items-center justify-center text-white font-bold">F</div>
                            <span className="font-bold text-xl tracking-tight text-brand">FoundersHub</span>
                        </div>
                        <div className="hidden md:flex items-center space-x-8">
                            <Link to="/feed" className="text-text-secondary hover:text-brand transition font-medium">Explore</Link>
                            <Link to="/auth" className="text-text-secondary hover:text-brand transition font-medium">Log In</Link>
                            <Link to="/auth" className="px-5 py-2 bg-brand text-white rounded-full font-semibold hover:bg-blue-700 transition shadow-sm">
                                Join Now
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="flex-grow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold text-heading tracking-tight mb-6">
                        Build in Public. <br className="hidden md:block" />
                        <span className="text-brand">One 60-Second Update at a Time.</span>
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-text-secondary leading-relaxed">
                        The vertical video platform for founders to share revenue milestones, product demos, and honest lessons.
                    </p>
                    <div className="mt-10 flex justify-center gap-4">
                        <Link to="/auth" className="px-8 py-4 bg-brand text-white rounded-full font-bold text-lg hover:bg-blue-700 transition shadow-lg transform hover:-translate-y-1">
                            Start Posting
                        </Link>
                        <Link to="/feed" className="px-8 py-4 bg-white text-brand border border-brand rounded-full font-bold text-lg hover:bg-blue-50 transition shadow-sm flex items-center gap-2">
                            <Play size={20} fill="currentColor" /> Watch Updates
                        </Link>
                    </div>
                </div>

                {/* Live Content Feed Preview */}
                <VideoGrid />

                {/* Featured Founders (LinkedIn Style Sidebar Concept adapted for Landing) */}
                <div className="bg-white py-16 border-y border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold mb-6">Top Builders this Week</h2>
                        <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
                            {/* Trending Founder Cards */}
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="min-w-[200px] p-4 border border-border rounded-xl flex flex-col items-center text-center bg-bg-secondary hover:border-brand transition cursor-pointer">
                                    <div className="relative">
                                        <img src={`https://i.pravatar.cc/150?u=${i}`} className="w-20 h-20 rounded-full mb-3 object-cover border-4 border-white shadow-sm" />
                                        <div className="absolute bottom-2 right-0 w-6 h-6 bg-brand text-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-white">
                                            {i}
                                        </div>
                                    </div>
                                    <h3 className="font-bold text-text-primary">Founder Name</h3>
                                    <p className="text-xs text-text-secondary mb-3">Building <strong>SaaS App</strong></p>
                                    <button className="text-brand text-sm font-semibold hover:underline">Follow</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Features / How it works */}
                <div className="bg-bg-secondary py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-3 gap-12 text-center">
                            <div className="p-8 rounded-2xl border border-border bg-white hover:shadow-xl hover:-translate-y-1 transition duration-300">
                                <div className="w-16 h-16 bg-blue-100 text-brand rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition">
                                    <Play size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Record Updates</h3>
                                <p className="text-text-secondary">Share 60-second vertical videos about your startup journey.</p>
                            </div>
                            <div className="p-8 rounded-2xl border border-border bg-white hover:shadow-xl hover:-translate-y-1 transition duration-300">
                                <div className="w-16 h-16 bg-blue-100 text-brand rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition">
                                    <TrendingUp size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Track Growth</h3>
                                <p className="text-text-secondary">Tag your videos with MRR, content, or product updates.</p>
                            </div>
                            <div className="p-8 rounded-2xl border border-border bg-white hover:shadow-xl hover:-translate-y-1 transition duration-300">
                                <div className="w-16 h-16 bg-blue-100 text-brand rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition">
                                    <Users size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Find Community</h3>
                                <p className="text-text-secondary">Connect with other founders building alongside you.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-border py-12">
                <div className="max-w-7xl mx-auto px-4 text-center text-text-secondary">
                    <p>&copy; 2026 FoundersHub. Built for builders.</p>
                </div>
            </footer>
        </div>
    );
}
