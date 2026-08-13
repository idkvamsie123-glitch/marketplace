import React, { useState, useEffect } from 'react';
import { X, Tag, IndianRupee, Image, Phone, User, Info } from 'lucide-react';

const CATEGORIES = ['Books', 'Electronics', 'Cycles', 'Notes', 'Furniture', 'Other'];
const CONDITIONS = ['New', 'Like New', 'Good', 'Fair', 'Poor'];
const TYPES = ['Sell', 'Rent', 'Exchange', 'Giveaway', 'Free'];

export default function CreateListingModal({ isOpen, onClose, onSubmit, listing = null }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: 'Books',
    condition: 'Good',
    type: 'Sell',
    image: '',
    sellerName: '',
    sellerPhone: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (listing) {
      // Split sellerContact if it has name and phone
      let sellerName = '';
      let sellerPhone = '';
      if (listing.sellerContact.includes('|')) {
        const parts = listing.sellerContact.split('|');
        sellerName = parts[0].trim();
        sellerPhone = parts[1].trim();
      } else {
        sellerPhone = listing.sellerContact;
        sellerName = listing.sellerContact.includes('@') ? listing.sellerContact.split('@')[0] : 'Seller';
      }

      setFormData({
        title: listing.title,
        description: listing.description,
        price: listing.price.toString(),
        category: listing.category === 'Appliances' ? 'Electronics' : (listing.category === 'Bikes' ? 'Cycles' : listing.category),
        condition: listing.condition,
        type: listing.type,
        image: listing.image || '',
        sellerName,
        sellerPhone
      });
    } else {
      setFormData({
        title: '',
        description: '',
        price: '',
        category: 'Books',
        condition: 'Good',
        type: 'Sell',
        image: '',
        sellerName: '',
        sellerPhone: ''
      });
    }
    setErrors({});
  }, [listing, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    
    // Price validation: required except for Free/Giveaway type
    const isFree = formData.type === 'Free' || formData.type === 'Giveaway';
    if (!isFree) {
      if (!formData.price.trim()) {
        newErrors.price = 'Price is required';
      } else if (isNaN(Number(formData.price)) || Number(formData.price) < 0) {
        newErrors.price = 'Please enter a valid positive price';
      }
    }

    if (!formData.sellerName.trim()) newErrors.sellerName = 'Seller name is required';
    if (!formData.sellerPhone.trim()) {
      newErrors.sellerPhone = 'Contact info is required';
    } else {
      // Basic phone format check if it contains numbers
      const digits = formData.sellerPhone.replace(/\D/g, '');
      if (digits.length < 5 && !formData.sellerPhone.includes('@')) {
        newErrors.sellerPhone = 'Please enter a valid contact phone or email';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Combine name and phone/contact info into the single schema field
    const sellerContact = `${formData.sellerName.trim()} | ${formData.sellerPhone.trim()}`;
    const priceVal = formData.type === 'Free' || formData.type === 'Giveaway' ? 0 : parseFloat(formData.price);

    const submissionData = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      price: priceVal,
      category: formData.category,
      condition: formData.condition,
      type: formData.type,
      image: formData.image.trim() || null,
      sellerContact
    };

    onSubmit(submissionData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
          <h2 className="text-xl font-bold text-slate-900">
            {listing ? 'Edit Listing' : 'Post New Item'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Scrollable */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4 flex-1">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="e.g. iPad Air (4th Gen) 64GB"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className={`w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm ${
                errors.title ? 'border-rose-300 focus:ring-rose-500' : 'border-slate-200'
              }`}
            />
            {errors.title && <p className="text-rose-500 text-[11px] mt-1">{errors.title}</p>}
          </div>

          {/* Category & Condition & Type (Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Category */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider mb-1">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm bg-white"
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Condition */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider mb-1">
                Condition
              </label>
              <select
                value={formData.condition}
                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm bg-white"
              >
                {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Listing Type */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider mb-1">
                Listing Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => {
                  const val = e.target.value;
                  const isFree = val === 'Free' || val === 'Giveaway';
                  setFormData({ 
                    ...formData, 
                    type: val,
                    price: isFree ? '0' : formData.price 
                  });
                }}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm bg-white"
              >
                {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          {/* Price & Image (Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Price */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider mb-1">
                Price (₹)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <IndianRupee className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  placeholder="0.00"
                  disabled={formData.type === 'Free' || formData.type === 'Giveaway'}
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className={`w-full pl-8 pr-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm ${
                    formData.type === 'Free' || formData.type === 'Giveaway' ? 'bg-slate-50 text-slate-400 border-slate-100 cursor-not-allowed' :
                    errors.price ? 'border-rose-300 focus:ring-rose-500' : 'border-slate-200'
                  }`}
                />
              </div>
              {errors.price && <p className="text-rose-500 text-[11px] mt-1">{errors.price}</p>}
            </div>

            {/* Image URL */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider mb-1">
                Image URL (Optional)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Image className="w-4 h-4" />
                </div>
                <input
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full pl-8 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider mb-1">
              Description
            </label>
            <textarea
              placeholder="Provide a detailed description of the item, condition, and meet-up preference..."
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className={`w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm ${
                errors.description ? 'border-rose-300 focus:ring-rose-500' : 'border-slate-200'
              }`}
            />
            {errors.description && <p className="text-rose-500 text-[11px] mt-1">{errors.description}</p>}
          </div>

          {/* Seller Information Group */}
          <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100 space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-primary-500" />
              Seller Contact Details
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Seller Name */}
              <div>
                <label className="block text-[10px] font-semibold uppercase text-slate-500 tracking-wider mb-1">
                  Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. Alex"
                    value={formData.sellerName}
                    onChange={(e) => setFormData({ ...formData, sellerName: e.target.value })}
                    className={`w-full pl-8 pr-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm bg-white ${
                      errors.sellerName ? 'border-rose-300 focus:ring-rose-500' : 'border-slate-200'
                    }`}
                  />
                </div>
                {errors.sellerName && <p className="text-rose-500 text-[11px] mt-1">{errors.sellerName}</p>}
              </div>

              {/* Seller Phone/WhatsApp */}
              <div>
                <label className="block text-[10px] font-semibold uppercase text-slate-500 tracking-wider mb-1">
                  WhatsApp / Phone
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. +1234567890"
                    value={formData.sellerPhone}
                    onChange={(e) => setFormData({ ...formData, sellerPhone: e.target.value })}
                    className={`w-full pl-8 pr-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm bg-white ${
                      errors.sellerPhone ? 'border-rose-300 focus:ring-rose-500' : 'border-slate-200'
                    }`}
                  />
                </div>
                {errors.sellerPhone && <p className="text-rose-500 text-[11px] mt-1">{errors.sellerPhone}</p>}
              </div>
            </div>
          </div>

          {/* Submit Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold rounded-xl text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm shadow-md shadow-primary-500/20 transition-all active:scale-95"
            >
              {listing ? 'Save Changes' : 'Create Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
