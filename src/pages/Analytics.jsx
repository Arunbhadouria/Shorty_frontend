import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { useQuery } from "@tanstack/react-query";
import toast, { Toaster } from "react-hot-toast";

export default function Analytics() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: analyticsData, isLoading, error } = useQuery({
    queryKey: ["analytics", id],
    queryFn: async () => {
      const response = await api.get(`/links/${id}/analytics`);
      return response.data.data;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-primary/30 border-t-brand-primary rounded-full animate-spin"></div>
          <p className="text-text-secondary font-medium animate-pulse">Loading deep analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center text-center px-4">
        <div className="glass-card p-10 max-w-md">
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Error Loading Data</h2>
          <p className="text-text-secondary mb-8">{error.response?.data?.message || error.message}</p>
          <button onClick={() => navigate("/dashboard")} className="btn-primary w-full">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const { totalClicks, dailyClicks, linkDetails } = analyticsData || {};

  const chartData = dailyClicks?.map((dataPoint) => ({
    date: new Date(dataPoint._id).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    clicks: dataPoint.clicks,
  })) || [];

  return (
    <div className="min-h-screen bg-bg-base pt-10 pb-20 px-4 md:px-8">
      <Toaster />
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors group text-text-secondary hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight">Analytics Insight</h1>
              <p className="text-text-secondary flex items-center gap-2 mt-1">
                For link: <span className="text-brand-primary font-mono">{linkDetails?.shortCode || id}</span>
              </p>
            </div>
          </div>

          <div className="flex gap-4 w-full md:w-auto">
            <div className="glass-card px-8 py-4 flex flex-col items-center flex-1 md:flex-initial">
              <span className="text-text-secondary text-xs font-bold uppercase tracking-widest mb-1">Total Clicks</span>
              <span className="text-4xl font-black text-white">{totalClicks || 0}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Main Chart */}
          <div className="glass-card p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white">Click Performance</h3>
              <div className="flex items-center gap-2 px-3 py-1 bg-brand-primary/10 rounded-full border border-brand-primary/20 text-brand-primary text-xs font-bold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
                </span>
                LIVE UPDATES
              </div>
            </div>

            <div className="h-[400px] w-full mt-4">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis
                      dataKey="date"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#94a3b8', fontSize: 12 }}
                      dy={10}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#94a3b8', fontSize: 12 }}
                      dx={-10}
                      allowDecimals={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
                      }}
                      itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="clicks"
                      stroke="#8b5cf6"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorClicks)"
                      animationDuration={1500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-text-secondary gap-4 opacity-50">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p className="text-xl font-medium">No performance data yet</p>
                  <p className="text-sm">Click data will appear once the link is visited.</p>
                </div>
              )}
            </div>
          </div>

          {/* Detailed Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-6">
              <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Link Information
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-text-secondary text-sm">Destination</span>
                  <span className="text-white text-sm font-medium truncate max-w-[200px]" title={linkDetails?.originalUrl}>{linkDetails?.originalUrl || "N/A"}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-text-secondary text-sm">Created On</span>
                  <span className="text-white text-sm font-medium">{linkDetails?.createdAt ? new Date(linkDetails.createdAt).toLocaleDateString() : "N/A"}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-text-secondary text-sm">Status</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${linkDetails?.isActive ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                    {linkDetails?.isActive ? "Active" : "Disabled"}
                  </span>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </div>
              <h4 className="text-white font-bold">Share Link</h4>
              <p className="text-text-secondary text-sm px-4">Ready to reach more people? Share your short link and track its performance in real-time.</p>
              <button
                onClick={() => {
                  const shortUrl = window.location.host + "/l/" + (linkDetails?.shortCode || "");
                  navigator.clipboard.writeText(shortUrl);
                  toast.success("Short URL copied!");
                }}
                className="btn-secondary w-full"
              >
                Copy Short Link
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
