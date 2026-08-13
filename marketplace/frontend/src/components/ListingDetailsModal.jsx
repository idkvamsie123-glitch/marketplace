import React from 'react';
import { X, Phone, Edit, Trash2, Tag, User, Clock, ArrowRight } from 'lucide-react';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop&q=60';

export default function ListingDetailsModal({ isOpen, onClose, listing, onEdit, onDelete }) {
  if (!isOpen || !listing) return null;

  const { id, title, description, price, category, condition, type, image, sellerContact, createdAt } = listing;

  // Parse sellerContact
  let sellerName = 'Seller';
  let sellerPhone = '';
  if (sellerContact.includes('|')) {
    const parts = sellerContact.split('|');
    sellerName = parts[0].trim();
    sellerPhone = parts[1].trim();
  } else {
    sellerPhone = sellerContact;
    sellerName = sellerContact.includes('@') ? sellerContact.split('@')[0] : 'Seller';
  }

  const isFree = price === 0 || type === 'Free' || type === 'Giveaway';
  
  // Format WhatsApp Link
  const cleanedPhone = sellerPhone.replace(/\D/g, '');
  const encodedMsg = encodeURIComponent(`Hi ${sellerName}, I am interested in your item "${title}" listed on CampusXchange. Is it still available?`);
  const isPhone = !sellerPhone.includes('@') && cleanedPhone.length > 5;
  const contactLink = isPhone 
    ? `https://wa.me/${cleanedPhone}?text=${encodedMsg}`
    : `mailto:${sellerPhone}?subject=${encodeURIComponent(`CampusXchange: ${title}`)}`;

  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Left Side - Image (Or Top on Mobile) */}
        <div className="md:w-1/2 relative bg-slate-100 min-h-[250px] md:min-h-full">
          <img
            src={image || DEFAULT_IMAGE}
            alt={title}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = DEFAULT_IMAGE; }}
          />
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2 rounded-xl bg-white/80 backdrop-blur-md hover:bg-white text-slate-700 shadow-sm md:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Right Side - Content */}
        <div className="md:w-1/2 p-6 flex flex-col justify-between overflow-y-auto">
          {/* Close button desktop */}
          <div className="hidden md:flex justify-end mb-2">
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-primary-600">
                {type}
              </span>
              <span className="px-2.5 py-1 rounded-xl text-xs font-semibold uppercase tracking-wider bg-slate-100 text-slate-700">
                {category}
              </span>
              <span className="px-2.5 py-1 rounded-xl text-xs font-semibold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-100">
                {condition}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-xl font-extrabold text-slate-900 leading-tight">
              {title}
            </h2>

            {/* Price Tag */}
            <div className="text-2xl font-black text-slate-900">
              {isFree ? (
                <span className="text-emerald-600 uppercase tracking-wide">Free</span>
              ) : (
              <span>₹{price.toLocaleString('en-IN')}</span>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Description</h4>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {description}
              </p>
            </div>

            {/* Seller info */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2.5">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Seller Details</h4>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                  <User className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{sellerName}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="font-mono text-xs">{sellerPhone}</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>Posted on {formattedDate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTAs and Admin Actions */}
          <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
            {/* Primary Contact Button */}
            <a
              href={contactLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all text-sm"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Contact Seller on {isPhone ? 'WhatsApp' : 'Email'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* Edit / Delete Row */}
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(listing)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition-colors"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to delete this listing?')) {
                    onDelete(id);
                  }
                }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 border border-rose-200 hover:bg-rose-50 text-rose-600 text-xs font-bold rounded-xl transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
