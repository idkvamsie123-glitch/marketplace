import React from 'react';
import { 
  LayoutGrid, 
  BookOpen, 
  Smartphone, 
  Bike, 
  FileText, 
  Armchair, 
  Tag 
} from 'lucide-react';

const CATEGORIES = [
  { name: 'All', icon: LayoutGrid },
  { name: 'Books', icon: BookOpen },
  { name: 'Electronics', icon: Smartphone },
  { name: 'Cycles', icon: Bike },
  { name: 'Notes', icon: FileText },
  { name: 'Furniture', icon: Armchair },
  { name: 'Other', icon: Tag }
];

export default function CategoryFilter({ activeCategory, onSelectCategory }) {
  return (
    <div className="w-full border-b border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium border transition-all duration-200 whitespace-nowrap active:scale-95 ${
                  isActive
                    ? 'bg-primary-600 border-primary-600 text-white shadow-md shadow-primary-500/25'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
