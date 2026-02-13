import React from 'react';
import { Settings, Link as LinkIcon, MapPin, Calendar, Play } from 'lucide-react';

const MOCK_PROFILE = {
    name: "Alex Rivera",
    handle: "@alexbuilds",
    bio: "Building ShipFast 🚀 | Helping founders launch in days, not weeks. YC W24.",
    location: "San Francisco, CA",
    website: "shipfast.com",
    joined: "January 2024",
    stats: {
        followers: "12.5k",
        following: "450",
        likes: "89k"
    },
    videos: Array(9).fill(null).map((_, i) => ({
        id: i,
        thumbnail: `https://picsum.photos/seed/${i + 10}/300/500`,
        views: "1.2k"
    }))
};

export default function Profile() {
    return (
        <div className="min-h-screen bg-bg-secondary pb-20">
            {/* Header */}
            <div className="bg-white pb-4 border-b border-border">
                {/* Cover Photo area (optional, using plain color for now) */}
                <div className="h-32 bg-brand/10 w-full relative">
                    {/* Back button or settings could go here */}
                </div>

                <div className="px-4 relative">
                    {/* Avatar */}
                    <div className="absolute -top-12 left-4">
                        <img
                            src="https://i.pravatar.cc/150?u=alex"
                            alt="Profile"
                            className="w-24 h-24 rounded-full border-4 border-white shadow-sm"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end pt-4 gap-2">
                        <button className="p-2 border border-border rounded-full hover:bg-gray-50 text-text-secondary">
                            <Settings size={20} />
                        </button>
                        <button className="px-6 py-2 bg-brand text-white font-bold rounded-full hover:bg-blue-700 transition shadow-sm">
                            Follow
                        </button>
                    </div>

                    {/* Info */}
                    <div className="mt-4">
                        <h1 className="text-2xl font-bold text-text-primary">{MOCK_PROFILE.name}</h1>
                        <p className="text-text-secondary font-medium">{MOCK_PROFILE.handle}</p>

                        <p className="mt-3 text-text-primary leading-relaxed whitespace-pre-wrap">{MOCK_PROFILE.bio}</p>

                        <div className="mt-3 flex flex-wrap gap-4 text-sm text-text-secondary">
                            <div className="flex items-center gap-1">
                                <LinkIcon size={14} />
                                <a href="#" className="text-brand font-medium hover:underline">{MOCK_PROFILE.website}</a>
                            </div>
                            <div className="flex items-center gap-1">
                                <MapPin size={14} />
                                <span>{MOCK_PROFILE.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Calendar size={14} />
                                <span>Joined {MOCK_PROFILE.joined}</span>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-6 mt-6 border-t border-border pt-4">
                            <div className="text-center">
                                <span className="block font-bold text-text-primary text-lg">{MOCK_PROFILE.stats.followers}</span>
                                <span className="text-xs text-text-secondary uppercase tracking-wide">Followers</span>
                            </div>
                            <div className="text-center">
                                <span className="block font-bold text-text-primary text-lg">{MOCK_PROFILE.stats.following}</span>
                                <span className="text-xs text-text-secondary uppercase tracking-wide">Following</span>
                            </div>
                            <div className="text-center">
                                <span className="block font-bold text-text-primary text-lg">{MOCK_PROFILE.stats.likes}</span>
                                <span className="text-xs text-text-secondary uppercase tracking-wide">Likes</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs (Videos, Liked, etc.) - Simplified for now */}
            <div className="flex border-b border-border bg-white mt-2">
                <button className="flex-1 py-3 text-brand border-b-2 border-brand font-semibold text-sm">Videos</button>
                <button className="flex-1 py-3 text-text-secondary font-medium text-sm hover:bg-gray-50">Liked</button>
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-3 gap-0.5 mt-0.5">
                {MOCK_PROFILE.videos.map((video) => (
                    <div key={video.id} className="aspect-[3/4] bg-gray-200 relative group cursor-pointer">
                        <img src={video.thumbnail} alt="" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
                        <div className="absolute bottom-1 left-1 text-white text-xs font-bold flex items-center gap-1 drop-shadow-md">
                            <Play size={10} fill="currentColor" /> {video.views}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
