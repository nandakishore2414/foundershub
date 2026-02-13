import React, { useState, useEffect, useRef } from 'react';
import VideoCard from '../components/VideoCard';

const MOCK_VIDEOS = [
    {
        id: 1,
        url: 'https://assets.mixkit.co/videos/preview/mixkit-man-working-on-his-laptop-308-large.mp4',
        likes: 120,
        comments: 45,
        description: "Just hit $10k MRR! Here's the 3 things that worked for us this month. 🚀 #buildinginpublic #saas",
        category: "Revenue Update",
        founder: {
            name: "Alex Rivera",
            handle: "alexbuilds",
            avatar: "https://i.pravatar.cc/150?u=alex"
        },
        startup: {
            name: "ShipFast",
            stage: "Seed"
        }
    },
    {
        id: 2,
        url: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-working-on-a-laptop-in-a-cafe-3986-large.mp4',
        likes: 892,
        comments: 123,
        description: "Big mistake we made with our database migration. Don't do this! 🛑 #techdebt #lessons",
        category: "Mistake",
        founder: {
            name: "Sarah Chen",
            handle: "sarahc",
            avatar: "https://i.pravatar.cc/150?u=sarah"
        },
        startup: {
            name: "DataFlow",
            stage: "Series A"
        }
    }
];

export default function Feed() {
    const [activeVideoId, setActiveVideoId] = useState(MOCK_VIDEOS[0].id);
    const feedRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const videoId = Number(entry.target.getAttribute('data-id'));
                        if (videoId) setActiveVideoId(videoId);
                    }
                });
            },
            { threshold: 0.6 }
        );

        const videoElements = feedRef.current?.querySelectorAll('[data-id]');
        videoElements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={feedRef}
            className="h-[calc(100vh-60px)] w-full overflow-y-scroll snap-y snap-mandatory bg-black no-scrollbar"
        >
            {MOCK_VIDEOS.map((video) => (
                <div key={video.id} data-id={video.id} className="h-full w-full snap-start relative">
                    <VideoCard video={video} isActive={activeVideoId === video.id} />
                </div>
            ))}
        </div>
    );
}
