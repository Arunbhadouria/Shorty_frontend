import React, { useState } from "react";
import api from "../api/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { getShortUrl } from "../utils/url";

export default function CreateLinkModal({ isOpen, onClose }) {
    const [originalUrl, setOriginalUrl] = useState("");
    const [createdLink, setCreatedLink] = useState(null);
    const queryClient = useQueryClient();

    const createLinkMutation = useMutation({
        mutationFn: (newLink) => api.post("/links", newLink),
        onSuccess: (res) => {
            queryClient.invalidateQueries(["links"]);
            queryClient.invalidateQueries(["all-links-overview"]);
            setCreatedLink(res.data.data);
            toast.success("Link shortened successfully!");
        },
        onError: (err) => toast.error(err.response?.data?.message || "Failed to create link"),
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!originalUrl) return;
        createLinkMutation.mutate({ originalUrl });
    };

    const handleClose = () => {
        setOriginalUrl("");
        setCreatedLink(null);
        onClose();
    };

    const copyToClipboard = () => {
        if (!createdLink) return;
        const shortUrl = getShortUrl(createdLink.shortCode);
        navigator.clipboard.writeText(shortUrl);
        toast.success("Copied to clipboard!");
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div
                className="glass-card w-full max-w-xl p-8 relative overflow-hidden shadow-2xl border-white/10"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={handleClose}
                    className="absolute right-6 top-6 text-text-secondary hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <h3 className="text-3xl font-black text-white tracking-tight">Shorten Link</h3>
                        <p className="text-text-secondary">Paste your long URL below to create a concise, trackable link.</p>
                    </div>

                    {!createdLink ? (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="relative">
                                <input
                                    type="url"
                                    placeholder="https://example.com/very-long-url"
                                    value={originalUrl}
                                    onChange={(e) => setOriginalUrl(e.target.value)}
                                    required
                                    autoFocus
                                    className="input-field py-4 text-lg"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={createLinkMutation.isPending}
                                className="btn-primary w-full py-4 text-lg font-bold flex items-center justify-center gap-2"
                            >
                                {createLinkMutation.isPending ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Shortening...</span>
                                    </>
                                ) : (
                                    <span>Shorten URL</span>
                                )}
                            </button>
                        </form>
                    ) : (
                        <div className="space-y-6 py-4 animate-in zoom-in-95 duration-300">
                            <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex flex-col items-center gap-4 text-center">
                                <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-white">Your link is ready!</h4>
                                    <p className="text-emerald-400/80 text-sm font-medium">It's now short, sweet, and trackable.</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
                                    <span className="text-brand-primary font-bold text-lg">{getShortUrl(createdLink.shortCode)}</span>
                                    <button
                                        onClick={copyToClipboard}
                                        className="p-2 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white rounded-lg transition-all"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                        </svg>
                                    </button>
                                </div>
                                <button
                                    onClick={handleClose}
                                    className="btn-secondary w-full py-3 font-bold"
                                >
                                    Done
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
