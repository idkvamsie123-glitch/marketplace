import React from 'react';
import ListingCard from './ListingCard';
import { AlertCircle } from 'lucide-react';

export default function ListingGrid({ listings, loading, onViewDetails }) {
  if (loading) {
    // Skeleton Loader Cards
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="animate-pulse bg-white rounded-3xl border border-slate-100 p-5 flex flex-col h-[350px]">
            <div className="bg-slate-200 aspect-[4/3] rounded-2xl mb-4 w-full" />
            <div className="flex gap-2 mb-3">
              <div className="h-5 bg-slate-200 rounded-lg w-16" />
              <div className="h-5 bg-slate-200 rounded-lg w-12" />
            </div>
            <div className="h-6 bg-slate-200 rounded-lg w-3/4 mb-2" />
            <div className="h-4 bg-slate-200 rounded-lg w-full mb-4 flex-1" />
            <div className="h-8 bg-slate-200 rounded-lg w-full mt-auto" />
          </div>
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white rounded-3xl border border-slate-100 shadow-sm max-w-lg mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-1">No listings found</h3>
        <p className="text-slate-500 text-sm max-w-xs">
          We couldn't find any campus items matching your search or filters. Try adjusting your query.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}
