import React from "react";

export default function CollectionList({
  collections,
  selectedCollection,
  setSelectedCollection,
  handleCreateCollection,
  newCollection,
  setNewCollection,
}) {
  return (
    <div className="glass-card p-6 h-full flex flex-col gap-6">
      <div>
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          Collections
        </h3>

        <form onSubmit={handleCreateCollection} className="flex gap-2 mb-6">
          <input
            placeholder="New folder..."
            value={newCollection}
            onChange={(e) => setNewCollection(e.target.value)}
            className="input-field py-2 text-sm"
          />
          <button className="btn-primary px-4 py-2 text-sm shadow-none">Add</button>
        </form>
      </div>

      <div className="space-y-1 overflow-y-auto pr-2">
        <button
          onClick={() => setSelectedCollection("")}
          className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 font-medium text-sm flex items-center justify-between group ${!selectedCollection
              ? "bg-brand-primary/20 text-brand-primary border border-brand-primary/30"
              : "text-text-secondary hover:bg-white/5 hover:text-white border border-transparent"
            }`}
        >
          <span>All Links</span>
          <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
        </button>

        {collections.map((col) => (
          <button
            key={col._id}
            onClick={() => setSelectedCollection(col._id)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 font-medium text-sm flex items-center justify-between group ${selectedCollection === col._id
                ? "bg-brand-primary/20 text-brand-primary border border-brand-primary/30"
                : "text-text-secondary hover:bg-white/5 hover:text-white border border-transparent"
              }`}
          >
            <span className="truncate">{col.name}</span>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
          </button>
        ))}

        {collections.length === 0 && (
          <p className="text-xs text-text-secondary text-center py-4 bg-white/5 rounded-lg border border-dashed border-white/10">
            No collections yet
          </p>
        )}
      </div>
    </div>
  );
}
