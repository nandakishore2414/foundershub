import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Auth() {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        navigate('/feed');
    };

    return (
        <div className="flex flex-col min-h-screen bg-bg-secondary font-sans text-text-primary bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
            <div className="absolute inset-0 bg-white/90 backdrop-blur-sm"></div>
            <div className="relative flex-grow flex items-center justify-center p-4">
                <div className="glass p-8 rounded-xl shadow-xl w-full max-w-md">
                    <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 bg-brand rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg">F</div>
                    </div>
                    <h2 className="text-3xl font-extrabold text-center mb-2 tracking-tight">Sign in</h2>
                    <p className="text-center text-text-secondary mb-8">Stay updated on your professional world</p>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <input type="email" placeholder="Email or Phone" className="w-full p-3 border border-border rounded-lg bg-white/50 focus:bg-white focus:ring-2 focus:ring-brand/20 focus:border-brand transition outline-none" required />
                        </div>
                        <div>
                            <input type="password" placeholder="Password" className="w-full p-3 border border-border rounded-lg bg-white/50 focus:bg-white focus:ring-2 focus:ring-brand/20 focus:border-brand transition outline-none" required />
                        </div>
                        <button type="submit" className="w-full py-3 bg-brand text-white rounded-full font-bold hover:bg-blue-700 transition shadow-lg transform active:scale-95">
                            Sign in
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-text-secondary">New to FoundersHub? <Link to="/auth" className="text-brand font-semibold hover:underline">Join now</Link></p>
                    </div>
                </div>
            </div>
            <footer className="relative py-6 text-center text-xs text-text-secondary z-10">
                <p>FoundersHub &copy; 2026</p>
            </footer>
        </div>
    );
}
