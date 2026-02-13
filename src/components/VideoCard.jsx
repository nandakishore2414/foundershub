import React, { useRef, useState, useEffect } from 'react';
import { Heart, MessageCircle, Share2, UserPlus, MoreHorizontal } from 'lucide-react';

export default function VideoCard({ video, isActive }) {
    const videoRef = useRef(null);
    const [isLiked, setIsLiked] = useState(false);

    useEffect(() => {
        if (isActive) {
            videoRef.current?.play().catch(e => console.log('Autoplay prevented:', e));
        } else {
            videoRef.current?.pause();
            if (videoRef.current) videoRef.current.currentTime = 0;
        }
    }, [isActive]);

    const togglePlay = () => {
        if (videoRef.current?.paused) {
            videoRef.current.play();
        } else {
            videoRef.current?.pause();
        }
    };

    const handleDoubleClick = (e) => {
        e.stopPropagation();
        setIsLiked(true);
        // Add heart animation logic here if needed, simplified for now
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.className = 'absolute text-6xl animate-ping pointer-events-none z-50';
        heart.style.left = `${e.nativeEvent.offsetX - 20}px`;
        heart.style.top = `${e.nativeEvent.offsetY - 20}px`;
        e.currentTarget.parentElement.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    };

    return (
        <div className="relative w-full h-full bg-black snap-start shrink-0">
            {/* Video Element */}
            <video
                ref={videoRef}
                src={video.url}
                className="w-full h-full object-cover"
                loop
                playsInline
                onClick={togglePlay}
                onDoubleClick={handleDoubleClick}
            />

            {/* Overlay Content */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/60 pointer-events-none" />

            {/* Right Interaction Bar */}
            <div className="absolute right-4 bottom-20 flex flex-col items-center gap-6 pointer-events-auto">
                <div className="relative group cursor-pointer">
                    <img src={video.founder.avatar} alt={video.founder.name} className="w-10 h-10 rounded-full border-2 border-white object-cover transition-transform hover:scale-110" />
                    <div className="absolute -bottom-2 -right-1 bg-brand text-white rounded-full p-0.5 shadow-sm">
                        <UserPlus size={12} />
                    </div>
                </div>

                <button onClick={() => setIsLiked(!isLiked)} className="flex flex-col items-center gap-1 group">
                    <div className={`p-2 rounded-full bg-black/20 backdrop-blur-sm transition-all active:scale-90 hover:bg-black/30 ${isLiked ? 'text-red-500' : 'text-white'}`}>
                        <Heart size={28} fill={isLiked ? 'currentColor' : 'none'} strokeWidth={2.5} />
                    </div>
                    <span className="text-white text-xs font-semibold drop-shadow-md">{video.likes}</span>
                </button>

                <button className="flex flex-col items-center gap-1 group">
                    <div className="p-2 rounded-full bg-black/20 backdrop-blur-sm text-white transition-all active:scale-90 hover:bg-black/30">
                        <MessageCircle size={28} strokeWidth={2.5} />
                    </div>
                    <span className="text-white text-xs font-semibold drop-shadow-md">{video.comments}</span>
                </button>

                <button className="flex flex-col items-center gap-1 group">
                    <div className="p-2 rounded-full bg-black/20 backdrop-blur-sm text-white transition-all active:scale-90 hover:bg-black/30">
                        <Share2 size={28} strokeWidth={2.5} />
                    </div>
                    <span className="text-white text-xs font-semibold drop-shadow-md">Share</span>
                </button>
            </div>

            {/* Bottom Founder Info */}
            <div className="absolute bottom-4 left-4 right-16 text-white pointer-events-auto text-left">
                <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-base shadow-black drop-shadow-md">@{video.founder.handle}</h3>
                    <span className="text-[10px] font-medium bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10">
                        {video.category}
                    </span>
                </div>
                <p className="text-sm opacity-90 leading-snug mb-2 drop-shadow-md">{video.description}</p>
                <div className="flex items-center gap-2 text-xs opacity-75">
                    <span className="font-semibold">{video.startup.name}</span> • <span>{video.startup.stage}</span>
                </div>
            </div>
        </div>
    );
}
