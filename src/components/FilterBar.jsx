import React from "react";
import api from "../api/axios";
import { useQuery } from "@tanstack/react-query";

export default function FilterBar({ selectedCollection, setSelectedCollection }) {
    const { data: collectionsData } = useQuery({
        queryKey: ["collections"],
        queryFn: async () => {
            const res = await api.get("/collections");
            return res.data.data;
        },
    });

    const collections = collectionsData || [];

    return (
        <div className="flex items-center gap-3 bg-white/5 p-1.5 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 pl-3 mr-1 text-text-secondary">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                <span className="text-xs font-bold uppercase tracking-widest">Filter</span>
            </div>

            <select
                value={selectedCollection}
                onChange={(e) => setSelectedCollection(e.target.value)}
                className="bg-bg-card text-white text-sm font-semibold py-2 px-4 rounded-lg border border-white/10 focus:outline-none focus:border-brand-primary/50 transition-colors cursor-pointer min-w-[160px]"
            >
                <option value="">All Collections</option>
                {collections.map((col) => (
                    <option key={col._id} value={col._id}>
                        {col.name}
                    </option>
                ))}
            </select>
        </div>
    );
}
