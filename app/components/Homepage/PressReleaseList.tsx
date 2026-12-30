'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface PressReleaseCardItem {
  id: string;
  title: string;
  date: string;
}

const ITEMS_PER_PAGE = 3;

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default function PressReleaseList({
  items,
}: {
  items: PressReleaseCardItem[];
}) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const visibleItems = items.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Cards Section */}
      <div className="flex flex-col gap-6">
        {visibleItems.map((item) => (
          <Link
            key={item.id}
            href={`/press-releases/${item.id}`}
            className="block bg-white rounded-lg p-6 md:p-8 border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-200"
          >
            <h4 className="text-[#1f3f49] text-xl font-bold mb-3 hover:text-[#69c445] transition-colors">
              {item.title}
            </h4>
            <p className="text-gray-400 text-sm font-medium">
              {formatDate(item.date)}
            </p>
          </Link>
        ))}
      </div>

      {/* Pagination Controls */}
      <nav
        aria-label="Press releases pagination"
        className="mt-10 flex items-center justify-center gap-2 sm:gap-3"
      >
        <button
          type="button"
          onClick={() => handlePageChange(safePage - 1)}
          disabled={safePage === 1}
          aria-label="Previous page"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-semibold text-[#1f3f49] transition-colors hover:border-[#69c445] hover:text-[#69c445] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:text-[#1f3f49] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;
            const isActive = page === safePage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => handlePageChange(page)}
                aria-label={`Page ${page}`}
                aria-current={isActive ? 'page' : undefined}
                className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#69c445] text-white border border-[#69c445]'
                    : 'bg-white text-[#1f3f49] border border-gray-200 hover:border-[#69c445] hover:text-[#69c445]'
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => handlePageChange(safePage + 1)}
          disabled={safePage === totalPages}
          aria-label="Next page"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-semibold text-[#1f3f49] transition-colors hover:border-[#69c445] hover:text-[#69c445] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:text-[#1f3f49] cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}
