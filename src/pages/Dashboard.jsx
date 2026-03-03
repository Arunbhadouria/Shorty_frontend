import React, { useState } from "react";
import api from "../api/axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast, Toaster } from "react-hot-toast";
import FilterBar from "../components/FilterBar";
import LinkTable from "../components/LinkTable";
import PaginationControls from "../components/PaginationControls";

export default function Dashboard() {
  const [selectedCollection, setSelectedCollection] = useState("");
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  // 1. Fetch Links
  const { data, isLoading, error } = useQuery({
    queryKey: ["links", page, selectedCollection],
    queryFn: async () => {
      const res = await api.get(
        `/links?page=${page}&limit=5${selectedCollection ? `&collection=${selectedCollection}` : ""
        }`
      );
      return res.data;
    },
  });

  // 2. Mutations
  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/links/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["links"]);
      queryClient.invalidateQueries(["all-links-analytics-aggregate"]);
      toast.success("Link deleted permanentely");
    },
    onError: (err) => toast.error(err.response?.data?.message || "Delete failed"),
  });

  const toggleMutation = useMutation({
    mutationFn: (id) => api.patch(`/links/${id}/toggle`),
    onSuccess: () => {
      queryClient.invalidateQueries(["links"]);
      queryClient.invalidateQueries(["all-links-analytics-aggregate"]);
      toast.success("Status updated");
    },
  });

  const copyToClipboard = (shortCode) => {
    const shortUrl = `${import.meta.env.VITE_API_URL.replace("/api", "")}/${shortCode}`;
    navigator.clipboard.writeText(shortUrl);
    toast.success("Copied to clipboard!");
  };

  if (error) return <div className="p-10 text-red-500">Error: {error.message}</div>;

  const links = data?.data || [];
  const totalPages = data?.pagination?.pages || 1;

  return (
    <div className="min-h-screen bg-bg-base p-8 space-y-8 pb-20">
      <Toaster />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/5">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-white tracking-tight">My Links</h1>
          <p className="text-text-secondary">Manage and track your shortened URLs</p>
        </div>

        <FilterBar
          selectedCollection={selectedCollection}
          setSelectedCollection={setSelectedCollection}
        />
      </div>

      {/* Main Content Area */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-12 h-12 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin"></div>
          <p className="text-text-secondary font-medium animate-pulse">Loading your links...</p>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in duration-700">
          <LinkTable
            links={links}
            selectedCollection={selectedCollection}
            copyToClipboard={copyToClipboard}
            toggleLink={(id) => toggleMutation.mutate(id)}
            handleDelete={(id) => {
              if (window.confirm("Are you sure?")) deleteMutation.mutate(id);
            }}
          />

          <PaginationControls
            page={page}
            setPage={setPage}
            totalPages={totalPages}
          />
        </div>
      )}
    </div>
  );
}
