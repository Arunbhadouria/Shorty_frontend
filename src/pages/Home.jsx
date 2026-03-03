import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import { useMutation } from "@tanstack/react-query";
import { toast, Toaster } from "react-hot-toast";
import { getShortUrl } from "../utils/url";

export default function Home() {
  const { token } = useAuth();
  const [url, setUrl] = useState("");
  const [shortenedLink, setShortenedLink] = useState(null);

  const shortenMutation = useMutation({
    mutationFn: (newLink) => api.post("/links", newLink),
    onSuccess: (res) => {
      setShortenedLink(res.data.data);
      toast.success("Link shortened!");
    },
    onError: (err) => toast.error(err.response?.data?.message || "Failed to shorten"),
  });

  const handleShorten = (e) => {
    e.preventDefault();
    if (!url) return;
    shortenMutation.mutate({ originalUrl: url });
  };

  const copyToClipboard = () => {
    if (!shortenedLink) return;
    const shortUrl = getShortUrl(shortenedLink.shortCode);
    navigator.clipboard.writeText(shortUrl);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-gradient-mesh flex flex-col items-center pt-20 px-4 pb-20">
      <Toaster />

      {/* Hero Section */}
      <div className="max-w-4xl text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-primary text-sm font-semibold tracking-wide uppercase">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
          </span>
          Modern URL Management
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
          Shorten Your Links, <br />
          <span className="text-gradient">Expand Your Reach</span>
        </h1>

        <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
          The ultimate platform for shortening, managing, and tracking your URLs. Get deep analytics and professional tools in one sleek interface.
        </p>

        {/* Shortening Form on Home Page */}
        <div className="w-full max-w-3xl mx-auto pt-8">
          <div className="glass-card p-2 md:p-3 flex flex-col md:flex-row gap-3 shadow-2xl relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative flex-1 flex flex-col md:flex-row gap-3 w-full">
              <input
                type="url"
                placeholder="Paste your long URL here..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-brand-primary/50 transition-all text-lg"
                required
              />
              <button
                onClick={handleShorten}
                disabled={shortenMutation.isPending}
                className="btn-primary px-10 py-4 text-lg font-bold min-w-[180px] flex items-center justify-center gap-2"
              >
                {shortenMutation.isPending ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  "Shorten Now"
                )}
              </button>
            </div>
          </div>

          {/* Result Area */}
          {shortenedLink && (
            <div className="mt-8 animate-in zoom-in-95 duration-500">
              <div className="glass-card p-6 border-brand-primary/20 flex flex-col md:flex-row items-center justify-between gap-6 bg-brand-primary/5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-primary/20 rounded-xl flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-text-secondary font-bold uppercase tracking-widest">Your shortened link</p>
                    <p className="text-2xl font-black text-white tracking-tight">{getShortUrl(shortenedLink.shortCode)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                  <button
                    onClick={copyToClipboard}
                    className="flex-1 md:flex-none btn-primary px-8 py-3 flex items-center justify-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                    Copy
                  </button>
                  {!token && (
                    <Link to="/signup" className="flex-1 md:flex-none btn-secondary px-8 py-3 whitespace-nowrap">
                      Save & Track Link
                    </Link>
                  )}
                </div>
              </div>
              {!token && (
                <p className="mt-4 text-sm text-text-secondary italic">
                  * Logged out users can only see this link here. <Link to="/signup" className="text-brand-primary font-bold hover:underline">Sign up</Link> to manage and track all your links.
                </p>
              )}
            </div>
          )}
        </div>

        {!shortenedLink && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to={token ? "/dashboard" : "/signup"}
              className="btn-primary w-full sm:w-auto text-lg px-10 py-4"
            >
              {token ? "Go to Dashboard" : "Get Started for Free"}
            </Link>
            <Link
              to={token ? "/dashboard" : "/login"}
              className="btn-secondary w-full sm:w-auto text-lg px-10 py-4"
            >
              {token ? "View My Analytics" : "View Analytics"}
            </Link>
          </div>
        )}
      </div>

      {/* Feature Preview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mt-32 w-full px-4 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
        <div className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300">
          <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:border-brand-primary/50 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3 text-white">Lightning Fast</h3>
          <p className="text-text-secondary">Shorten URLs in seconds and experience zero-latency redirections for your users.</p>
        </div>

        <div className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300">
          <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:border-brand-primary/50 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3 text-white">Smart Analytics</h3>
          <p className="text-text-secondary">Track clicks, geographic data, and device types to understand your audience better.</p>
        </div>

        <div className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300">
          <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:border-brand-primary/50 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3 text-white">Enterprise Security</h3>
          <p className="text-text-secondary">All links are protected by advanced security measures to prevent spam and phishing.</p>
        </div>
      </div>
    </div>
  );
}
