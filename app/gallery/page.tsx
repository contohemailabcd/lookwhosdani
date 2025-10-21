'use client';

import React from 'react';
import GalleryMasonry from '@/components/GalleryMasonry';

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900">Gallery</h1>
          <p className="mt-2 text-gray-600">
            Koleksi foto dan karya terbaru
          </p>
        </div>
      </div>

      {/* Gallery Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <GalleryMasonry
          initialLimit={6}
          // category="photography" // Uncomment untuk filter berdasarkan kategori
        />
      </div>
    </div>
  );
}