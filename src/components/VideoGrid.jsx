import React from 'react';
import { Heart, MessageCircle, Play } from 'lucide-react';

const TRENDING_VIDEOS = [
    {
        id: 1,
        thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1740&auto=format&fit=crop",
        views: "12.5k",
        title: "How we scaled to $10k MRR",
        founder: "Alex R.",
        category: "Revenue"
    },
    {
        id: 2,
        thumbnail: "https://images.unsplash.com/photo-1531297424005-06674ceb1ce9?q=80&w=1740&auto=format&fit=crop",
        views: "8.2k",
        title: "New feature drop: Dark Mode",
        founder: "Sarah C.",
        category: "Product"
    },
    {
        id: 3,
        thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1740&auto=format&fit=crop",
        views: "5.1k",
        title: "Mistakes I made pitching YC",
        founder: "Mike T.",
        category: "Lesson"
    },
    {
        id: 4,
        thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1740&auto=format&fit=crop",
        views: "22k",
        title: "Our hiring process revealed",
        founder: "Emily W.",
        category: "Culture"
    },
    {
        id: 5,
        thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1740&auto=format&fit=crop",
        views: "3.4k",
        title: "Switching to Postgres",
        founder: "David K.",
        category: "Tech"
    },
    {
        id: 6,
        thumbnail: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1740&auto=format&fit=crop",
        views: "15k",
        title: "Marketing on $0 budget",
        founder: "Lisa M.",
        category: "Growth"
    }
];

export default function VideoGrid() {
    return (
        <section className="py-16 bg-bg-secondary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-text-primary">Trending Updates</h2>
                        <p className="text-text-secondary mt-2">See what founders are building right now.</p>
                    </div>
                    <button className="text-brand font-semibold hover:underline">View All</button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {TRENDING_VIDEOS.map((video) => (
                        <div key={video.id} className="group relative aspect-[9/16] bg-black rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <img
                                src={video.thumbnail}
                                alt={video.title}
                                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-500"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition" />

                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                                    <Play size={24} fill="currentColor" />
                                </div>
                            </div>

                            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                                <span className="text-[10px] font-bold uppercase tracking-wider bg-brand/80 px-2 py-0.5 rounded-full backdrop-blur-sm mb-2 inline-block">
                                    {video.category}
                                </span>
                                <h3 className="font-bold text-sm leading-tight mb-1 line-clamp-2">{video.title}</h3>
                                <p className="text-xs opacity-90">{video.founder}</p>
                                <div className="flex items-center gap-3 mt-2 text-xs opacity-75">
                                    <span className="flex items-center gap-1"><Play size={10} /> {video.views}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
