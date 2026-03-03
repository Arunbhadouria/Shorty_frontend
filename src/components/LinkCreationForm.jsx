import React from "react";

export default function LinkCreationForm({
  originalUrl,
  setOriginalUrl,
  selectedCollection,
  handleCreate,
  loading,
}) {
  return (
    <div className="glass-card p-8 mb-8 relative overflow-hidden group">
      {/* Subtle animated border gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      <div className="relative z-10">
        <h3 className="text-xl font-bold text-white mb-6">Shorten a New Link</h3>

        <form onSubmit={handleCreate} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <input
              type="url"
              placeholder="Paste your long URL here..."
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              required
              className="input-field pl-12 py-4"
            />
          </div>

          <button
            disabled={loading}
            className="btn-primary px-10 py-4 text-lg font-bold flex items-center justify-center gap-2 min-w-[180px]"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Creating...
              </>
            ) : (
              "Shorten Now"
            )}
          </button>
        </form>

        {selectedCollection && (
          <p className="mt-4 text-sm text-text-secondary flex items-center gap-2 animate-in fade-in slide-in-from-left-4">
            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
            Adding to collection: <span className="text-white font-semibold italic">
              {/* Note: In a real app we'd pass the collection name here, for now using placeholder logic */}
              Specific Collection
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
