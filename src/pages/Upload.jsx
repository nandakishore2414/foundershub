import React, { useState } from 'react';
import { Upload as UploadIcon, X, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Upload() {
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Header */}
            <div className="h-14 border-b border-border flex items-center justify-between px-4 sticky top-0 bg-white z-50">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-text-primary">
                    <X size={24} />
                </button>
                <h1 className="font-bold text-lg">New Post</h1>
                <div className="w-8" /> {/* Spacer */}
            </div>

            <div className="flex-grow p-6 flex flex-col gap-6">
                {/* Upload Area */}
                {!file ? (
                    <label
                        className={`flex-grow border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-4 transition cursor-pointer
                   ${dragActive ? 'border-brand bg-brand/5' : 'border-border bg-bg-secondary'}`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <input type="file" className="hidden" onChange={handleChange} accept="video/*" />
                        <div className="p-4 bg-white rounded-full shadow-sm">
                            <UploadIcon size={32} className="text-brand" />
                        </div>
                        <div className="text-center">
                            <p className="font-bold text-text-primary">Upload a Video</p>
                            <p className="text-sm text-text-secondary mt-1">Drag and drop or tap to select</p>
                        </div>
                    </label>
                ) : (
                    <div className="flex-grow bg-black rounded-2xl relative overflow-hidden group">
                        <video src={URL.createObjectURL(file)} className="w-full h-full object-cover opacity-80" />
                        <button
                            onClick={() => setFile(null)}
                            className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition"
                        >
                            <X size={20} />
                        </button>
                    </div>
                )}

                {/* Form Fields */}
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Title</label>
                        <input type="text" placeholder="What's this update about?" className="w-full p-4 bg-bg-secondary rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-brand/20 transition" />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Category</label>
                        <div className="flex flex-wrap gap-2">
                            {['Revenue', 'Product Demo', 'Mistake', 'Lesson', 'Ask'].map(cat => (
                                <button key={cat} className="px-4 py-2 bg-bg-secondary rounded-full text-sm font-medium hover:bg-brand/10 hover:text-brand transition border border-transparent hover:border-brand/20">
                                    {cat}
                                </button>
                            ))}
                            <button className="px-4 py-2 border border-dashed border-border text-text-secondary rounded-full text-sm flex items-center gap-1 hover:border-text-primary transition">
                                <Plus size={14} /> Custom
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Description</label>
                        <textarea rows={3} placeholder="Add more context..." className="w-full p-4 bg-bg-secondary rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-brand/20 transition resize-none"></textarea>
                    </div>
                </div>

                {/* Submit */}
                <button className="w-full py-4 bg-brand text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed" disabled={!file}>
                    Post Update
                </button>
            </div>
        </div>
    );
}
