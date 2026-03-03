import React from "react";
import api from "../api/axios";
import { useQuery } from "@tanstack/react-query";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from "recharts";
import { Toaster } from "react-hot-toast";

const getDomainName = (url) => {
    try {
        const hostname = new URL(url).hostname;
        return hostname.replace("www.", "");
    } catch (e) {
        return "Unknown Link";
    }
};

const getFavicon = (url) => {
    try {
        const domain = new URL(url).origin;
        return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
    } catch (e) {
        return null;
    }
};

export default function Overview() {
    const { data: analyticsData, isLoading, error } = useQuery({
        queryKey: ["all-links-analytics-aggregate"],
        queryFn: async () => {
            const res = await api.get("/links?limit=100");
            const links = res.data.data || [];

            if (links.length === 0) return { links: [], totalClicks: 0, sortedLinks: [] };

            const analyticsPromises = links.map(async (link) => {
                try {
                    const analyticsRes = await api.get(`/links/${link._id}/analytics`);
                    return {
                        ...link,
                        clicks: analyticsRes.data.data.totalClicks || 0,
                        dailyClicks: analyticsRes.data.data.dailyClicks || [],
                        displayName: getDomainName(link.originalUrl),
                        icon: getFavicon(link.originalUrl)
                    };
                } catch (err) {
                    console.error(`Failed to fetch analytics for link ${link._id}`, err);
                    return {
                        ...link,
                        clicks: 0,
                        dailyClicks: [],
                        displayName: getDomainName(link.originalUrl),
                        icon: getFavicon(link.originalUrl)
                    };
                }
            });

            const linksWithAnalytics = await Promise.all(analyticsPromises);
            const totalClicks = linksWithAnalytics.reduce((acc, curr) => acc + curr.clicks, 0);
            const sortedLinks = [...linksWithAnalytics].sort((a, b) => b.clicks - a.clicks);
            const averageClicks = linksWithAnalytics.length ? (totalClicks / linksWithAnalytics.length).toFixed(1) : 0;

            return {
                links: linksWithAnalytics,
                totalClicks,
                sortedLinks,
                averageClicks
            };
        },
    });

    if (isLoading) {
        return (
            <div className="min-h-screen bg-bg-base flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-brand-primary/30 border-t-brand-primary rounded-full animate-spin"></div>
                    <p className="text-text-secondary font-medium animate-pulse">Aggregating site identity and stats...</p>
                </div>
            </div>
        );
    }

    const { totalClicks, sortedLinks, links, averageClicks } = analyticsData || {};

    const topPerformersChartData = sortedLinks?.slice(0, 5).map(l => ({
        name: l.displayName,
        clicks: l.clicks || 0,
        shortCode: l.shortCode
    })) || [];

    return (
        <div className="min-h-screen bg-bg-base p-8 space-y-8">
            <Toaster />

            <div className="space-y-1">
                <h1 className="text-4xl font-black text-white tracking-tight">Overview Analytics</h1>
                <p className="text-text-secondary">Combined performance metrics for all your links</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="glass-card p-6 border-l-4 border-l-brand-primary">
                    <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-2">Total Clicks</p>
                    <p className="text-3xl font-black text-white">{totalClicks || 0}</p>
                </div>
                <div className="glass-card p-6 border-l-4 border-l-brand-secondary">
                    <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-2">Total Links</p>
                    <p className="text-3xl font-black text-white">{links?.length || 0}</p>
                </div>
                <div className="glass-card p-6 border-l-4 border-l-brand-accent">
                    <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-2">Top Performer</p>
                    <p className="text-3xl font-black text-white">{sortedLinks?.[0]?.clicks || 0} <span className="text-sm font-normal text-text-secondary">clicks</span></p>
                </div>
                <div className="glass-card p-6 border-l-4 border-l-indigo-400">
                    <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-2">Avg Clicks/Link</p>
                    <p className="text-3xl font-black text-white">{averageClicks || 0}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass-card p-8 space-y-6">
                    <h3 className="text-xl font-bold text-white">Engagement Comparison</h3>
                    <div className="h-[300px] w-full">
                        {topPerformersChartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={topPerformersChartData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                        contentStyle={{
                                            backgroundColor: 'rgba(22, 31, 39, 0.95)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '12px'
                                        }}
                                        labelStyle={{ color: '#ee4824', fontWeight: 'bold' }}
                                    />
                                    <Bar dataKey="clicks" radius={[4, 4, 0, 0]}>
                                        {topPerformersChartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={index === 0 ? "#ee4824" : "#27313d"} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-text-secondary opacity-50">
                                No engagement data to compare
                            </div>
                        )}
                    </div>
                </div>

                <div className="glass-card p-8 flex flex-col">
                    <h3 className="text-xl font-bold text-white mb-6">Link Performance</h3>
                    <div className="overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-text-secondary text-xs font-bold uppercase border-b border-white/5 pb-4">
                                    <th className="pb-4">Source & Code</th>
                                    <th className="pb-4 text-right">Clicks</th>
                                    <th className="pb-4 text-right">Insight</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm font-medium">
                                {sortedLinks?.map((link, idx) => (
                                    <tr key={link._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="py-4">
                                            <div className="flex items-center gap-3">
                                                {link.icon && (
                                                    <img
                                                        src={link.icon}
                                                        alt=""
                                                        className="w-8 h-8 rounded-lg bg-white/5 p-1.5 border border-white/10"
                                                        onError={(e) => e.target.style.display = 'none'}
                                                    />
                                                )}
                                                <div>
                                                    <p className="text-white font-bold tracking-tight leading-tight">{link.displayName}</p>
                                                    <p className="text-brand-primary font-mono text-[10px] mt-0.5">{link.shortCode}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 text-right text-white font-black text-lg">{link.clicks || 0}</td>
                                        <td className="py-4 text-right">
                                            <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-black ${(link.clicks || 0) >= parseFloat(averageClicks) ? "text-emerald-400 bg-emerald-400/10" : "text-amber-400 bg-amber-400/10"
                                                }`}>
                                                {(link.clicks || 0) >= parseFloat(averageClicks) ? "Winning" : "Needs Love"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {(!sortedLinks || sortedLinks.length === 0) && (
                                    <tr>
                                        <td colSpan="3" className="py-10 text-center text-text-secondary">No assets found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
