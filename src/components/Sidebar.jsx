import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import CreateLinkModal from "./CreateLinkModal";

export default function Sidebar() {
    const { token, logout } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        {
            name: "Links", path: "/dashboard", icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
            )
        },
        {
            name: "Overview", path: "/overview", icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            )
        },
    ];

    if (!token) return null;

    return (
        <>
            <div className="w-64 min-h-screen bg-bg-card border-r border-white/5 flex flex-col fixed left-0 top-0 z-40">
                <div className="p-6">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20 transform group-hover:rotate-12 transition-transform">
                            <span className="text-white font-bold text-2xl leading-none italic">S</span>
                        </div>
                        <h2 className="text-2xl font-black text-gradient tracking-tight">Shorty</h2>
                    </Link>
                </div>

                <div className="px-4 py-6 flex-1 space-y-2">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="w-full btn-primary flex items-center justify-center gap-2 py-3 mb-8 shadow-xl shadow-brand-primary/10 transition-transform active:scale-95"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span className="font-bold uppercase tracking-wider text-sm">Create New</span>
                    </button>

                    <div className="space-y-1">
                        {menuItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${location.pathname === item.path
                                        ? "bg-brand-primary/10 text-brand-primary border border-brand-primary/20"
                                        : "text-text-secondary hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <span className={`${location.pathname === item.path ? "text-brand-primary" : "text-text-secondary group-hover:text-white"}`}>
                                    {item.icon}
                                </span>
                                <span className="font-semibold tracking-wide">{item.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="p-4 border-t border-white/5">
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 group"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        <span className="font-semibold">Sign Out</span>
                    </button>
                </div>
            </div>

            <CreateLinkModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
