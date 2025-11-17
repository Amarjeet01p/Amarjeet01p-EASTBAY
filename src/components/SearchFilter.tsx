import React from 'react';
import { Search } from 'lucide-react';
import { Input } from './ui/input';

export function SearchFilter() {
  const filters = ['Category', 'Service Area', 'Delivery Time', 'Audience (Staff, Faculty, Students, Public)'];

  return (
    <section className="bg-white py-12">
      <div className="max-w-[1200px] mx-auto px-8">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0A1A3F] opacity-50" />
          <Input
            type="text"
            placeholder="Search services, forms, or policies…"
            className="h-[60px] pl-14 pr-6 rounded-[14px] border-[#E5E5E5] shadow-sm focus:shadow-md transition-shadow text-base"
          />
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              className="px-5 py-2 bg-white border-2 border-[#0A1A3F] text-[#0A1A3F] rounded-[12px] hover:bg-[#F5F6F8] transition-all duration-200 hover:shadow-md"
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
