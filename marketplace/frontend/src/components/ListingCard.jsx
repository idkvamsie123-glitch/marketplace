import React from 'react';
import { Tag, User, MapPin } from 'lucide-react';

const CONDITION_COLORS = {
  'New': 'bg-emerald-50 text-emerald-700 border-emerald-100',
  'Like New': 'bg-teal-50 text-teal-700 border-teal-100',
  'Good': 'bg-blue-50 text-blue-700 border-blue-100',
  'Fair': 'bg-amber-50 text-amber-700 border-amber-100',
  'Poor': 'bg-rose-50 text-rose-700 border-rose-100'
};

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop&q=60';

export default function ListingCard({ listing, onViewDetails }) {
  const { title, price, category, condition, type, image, sellerContact } = listing;

  const isFree = price === 0 || type === 'Free' || type === 'Giveaway';
  const conditionStyle = CONDITION_COLORS[condition] || 'bg-slate-50 text-slate-700 border-slate-100';

  return (
    <div className="group flex flex-col bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      {/* Image Container */}
      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
        <img
          src={image || DEFAULT_IMAGE}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
          onError={(e) => { e.target.src = DEFAULT_IMAGE; }}
        />
        
        {/* Type Overlay Badge */}
        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-xl text-xs font-semibold uppercase tracking-wider shadow-sm text-white ${
          type === 'Sell' ? 'bg-indigo-600' :
          type === 'Rent' ? 'bg-amber-500' :
          type === 'Exchange' ? 'bg-purple-600' : 'bg-emerald-600'
        }`}>
          {type}
        </span>

        {/* Price/FREE Badge */}
        <div className="absolute bottom-3 right-3">
          {isFree ? (
            <span className="px-3 py-1 bg-emerald-500 text-white font-extrabold text-xs rounded-xl shadow-md uppercase tracking-wider">
              Free
            </span>
          ) : (
            <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-slate-900 font-extrabold text-sm rounded-xl shadow-md">
              ₹{price.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Meta info (Category & Condition) */}
        <div className="flex items-center gap-2 mb-2.5 flex-wrap">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-xl uppercase tracking-wider">
            {category}
          </span>
          <span className={`px-2.5 py-1 border rounded-xl text-[11px] font-medium ${conditionStyle}`}>
            {condition}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-slate-900 text-base line-clamp-1 group-hover:text-primary-600 transition-colors mb-2">
          {title}
        </h3>

        {/* Description Snippet */}
        <p className="text-slate-500 text-xs line-clamp-2 mb-4 flex-1">
          {listing.description}
        </p>

        {/* Seller Info & CTA */}
        <div className="border-t border-slate-50 pt-4 flex items-center justify-between gap-2 mt-auto">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
              <User className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-medium text-slate-600 truncate">
              {sellerContact.includes('@') ? sellerContact.split('@')[0] : 'Seller'}
            </span>
          </div>
          
          <button
            onClick={() => onViewDetails(listing)}
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-primary-600 text-white text-xs font-semibold rounded-xl transition-colors active:scale-95"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
