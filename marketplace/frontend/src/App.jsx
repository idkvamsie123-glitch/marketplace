import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { RefreshCw, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import ListingGrid from './components/ListingGrid';
import ListingDetailsModal from './components/ListingDetailsModal';
import CreateListingModal from './components/CreateListingModal';

const API_URL = 'http://localhost:5000/api';

export default function App() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  // Modals state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);
  const [editingListing, setEditingListing] = useState(null);

  // Fetch listings from the server
  const fetchListings = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchQuery) params.search = searchQuery;
      
      if (category !== 'All') {
        if (category === 'Cycles') {
          // Check for either Bikes or Cycles
          params.category = 'Bikes';
        } else if (category === 'Electronics') {
          params.category = 'Appliances';
        } else {
          params.category = category;
        }
      }

      params.sortBy = sortBy;
      params.sortOrder = sortOrder;

      const response = await axios.get(`${API_URL}/listings`, { params });
      
      // Fallback mapping for category display in frontend cards
      const mappedListings = response.data.map(item => {
        let displayCat = item.category;
        if (item.category === 'Bikes') displayCat = 'Cycles';
        if (item.category === 'Appliances') displayCat = 'Electronics';
        return { ...item, category: displayCat };
      });

      setListings(mappedListings);
    } catch (error) {
      console.error('Error fetching listings:', error);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, category, sortBy, sortOrder]);

  // Effect to load on criteria change
  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  // Handle Search Input
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  // Handle Create or Update submission
  const handleFormSubmit = async (data) => {
    try {
      // Map category back if needed (Cycles -> Bikes, Electronics -> Appliances)
      const mappedData = { ...data };
      if (data.category === 'Cycles') mappedData.category = 'Bikes';
      if (data.category === 'Electronics') mappedData.category = 'Appliances';

      if (editingListing) {
        // Edit flow
        const response = await axios.put(`${API_URL}/listings/${editingListing.id}`, mappedData);
        // Map category for local display
        const updated = {
          ...response.data,
          category: response.data.category === 'Bikes' ? 'Cycles' : (response.data.category === 'Appliances' ? 'Electronics' : response.data.category)
        };
        
        // Update local listings state instantly
        setListings(prev => prev.map(item => item.id === editingListing.id ? updated : item));
        
        // Update selectedListing details modal if open
        if (selectedListing && selectedListing.id === editingListing.id) {
          setSelectedListing(updated);
        }
      } else {
        // Create flow
        const response = await axios.post(`${API_URL}/listings`, mappedData);
        const created = {
          ...response.data,
          category: response.data.category === 'Bikes' ? 'Cycles' : (response.data.category === 'Appliances' ? 'Electronics' : response.data.category)
        };

        // Add to listings instantly (prepend to show first)
        setListings(prev => [created, ...prev]);
      }
      
      // Close Modals
      setIsCreateOpen(false);
      setEditingListing(null);
    } catch (error) {
      console.error('Error submitting listing:', error);
      alert('Failed to save listing. Make sure the backend server is running.');
    }
  };

  // Handle Delete listing
  const handleDeleteListing = async (id) => {
    try {
      await axios.delete(`${API_URL}/listings/${id}`);
      
      // Update local state instantly
      setListings(prev => prev.filter(item => item.id !== id));
      
      // Close modals
      setIsDetailsOpen(false);
      setSelectedListing(null);
    } catch (error) {
      console.error('Error deleting listing:', error);
      alert('Failed to delete listing.');
    }
  };

  // Open Details Modal
  const handleViewDetails = (listing) => {
    setSelectedListing(listing);
    setIsDetailsOpen(true);
  };

  // Open Edit Modal
  const handleEditClick = (listing) => {
    setEditingListing(listing);
    setIsCreateOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased font-sans">
      {/* Header */}
      <Header
        onSearch={handleSearch}
        onPostClick={() => {
          setEditingListing(null);
          setIsCreateOpen(true);
        }}
      />

      {/* Category Horizontal Pills */}
      <CategoryFilter
        activeCategory={category}
        onSelectCategory={setCategory}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Filter bar & Sorting controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              Recent Listings
              {category !== 'All' && (
                <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-2.5 py-0.5 rounded-full">
                  {category}
                </span>
              )}
            </h1>
            <p className="text-slate-500 text-xs mt-0.5">Explore deals, giveaways, and exchanges around campus.</p>
          </div>

          {/* Sort Controls */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-600 font-semibold shadow-sm">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <span>Sort By:</span>
            </div>
            
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-');
                setSortBy(field);
                setSortOrder(order);
              }}
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
            >
              <option value="createdAt-desc">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="title-asc">Alphabetical</option>
            </select>

            <button
              onClick={fetchListings}
              className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-500 hover:text-slate-700 active:scale-95 shadow-sm transition-all"
              title="Refresh listings"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Listing Grid */}
        <ListingGrid
          listings={listings}
          loading={loading}
          onViewDetails={handleViewDetails}
        />
      </main>

      {/* Modals */}
      <CreateListingModal
        isOpen={isCreateOpen}
        onClose={() => {
          setIsCreateOpen(false);
          setEditingListing(null);
        }}
        onSubmit={handleFormSubmit}
        listing={editingListing}
      />

      <ListingDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setSelectedListing(null);
        }}
        listing={selectedListing}
        onEdit={(listing) => {
          setIsDetailsOpen(false);
          handleEditClick(listing);
        }}
        onDelete={handleDeleteListing}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs text-slate-400 mt-12 shrink-0">
        <p>© 2026 CampusXchange. All rights reserved. Crafted for university campuses.</p>
      </footer>
    </div>
  );
}
