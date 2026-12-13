import React from 'react';
import { Search, X, Sparkles, Cake, Coffee, IceCream, Cookie, Bean, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '../data/menuData';

interface CategoryFilterProps {
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  totalCount: number;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  all: <Sparkles className="w-4 h-4" />,
  cake: <Cake className="w-4 h-4" />,
  beverage: <Coffee className="w-4 h-4" />,
  bingsoo: <IceCream className="w-4 h-4" />,
  dessert: <Cookie className="w-4 h-4" />,
  coffee_beans: <Bean className="w-4 h-4" />
};

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  totalCount,
}) => {
  return (
    <div className="space-y-4 mb-6">
      {/* Category Pills Slider */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all duration-150 ${
                isActive
                  ? 'bg-gray-900 text-white shadow-md shadow-gray-900/10 scale-[1.02]'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <span className={isActive ? 'text-amber-400' : 'text-gray-400'}>
                {CATEGORY_ICONS[cat.id] || <Sparkles className="w-4 h-4" />}
              </span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Search Bar & Sort Dropdown */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-gray-200 shadow-2xs">
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="메뉴명 검색 (예: 망고, 아샷추, 스콘)..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-9 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5 rounded-full"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Results Count & Sort Dropdown */}
        <div className="flex items-center justify-between w-full sm:w-auto gap-4">
          <span className="text-xs text-gray-500 font-medium">
            총 <strong className="text-amber-600 font-bold">{totalCount}개</strong>의 메뉴
          </span>

          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <SlidersHorizontal className="w-3.5 h-3.5 text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="bg-gray-50 border border-gray-200 text-gray-700 font-medium text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
            >
              <option value="default">기본순</option>
              <option value="price_asc">가격 낮은순</option>
              <option value="price_desc">가격 높은순</option>
              <option value="name">이름순</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
