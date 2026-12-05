'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TRACKSUIT_COLORS } from '@/lib/tracksuit-colors';
import { calculateBundlePrice, calculateBundleOriginalPrice, calculateSweatPrice, calculateTrackSweaterPrice, percentOff, TRACK_PANTS_BASE_PRICE, ZIPUP_HOODIE_BASE_PRICE } from '@/lib/pricing';

export default function CollectionPage() {
  const products: {
    id: string;
    name: string;
    description: string;
    price: number;
    originalPrice: number;
    image: string;
    slug: string;
    available: boolean;
    comingSoon?: boolean;
    onSale: boolean;
    hasColors?: boolean;
    blackFriday?: boolean;
  }[] = [
    {
      id: 'tracksuit',
      name: 'SCORPIONX TRACKPANTS BAGGY + ZIPUP HOODIE CROPPED',
      description: 'The full set: cropped zip-up hoodie + baggy track pants, in 4 colors.',
      price: calculateBundlePrice(1),
      originalPrice: calculateBundleOriginalPrice(1),
      image: '/tracksuit/cover.jpg',
      slug: '/tracksuit',
      available: true,
      comingSoon: false,
      onSale: true,
      hasColors: true,
      blackFriday: true,
    },
    {
      id: 'track-pants-black',
      name: 'SCORPIONX TRACK PANTS BLACK',
      description: 'Premium quality track pants designed for comfort and style. Perfect for everyday wear.',
      price: calculateSweatPrice(1),
      originalPrice: TRACK_PANTS_BASE_PRICE,
      image: '/bkp.jpeg',
      slug: '/track-pants-black',
      available: true,
      hasColors: true,
      blackFriday: true,
      comingSoon: false,
      onSale: false,
    },
    {
      id: 'zipup-hoodie-black',
      name: 'SCORPIONX ZIPUP HOODIE BLACK',
      description: 'Premium cropped zip-up hoodie designed for comfort and style. Perfect for everyday wear.',
      price: calculateTrackSweaterPrice(1),
      originalPrice: ZIPUP_HOODIE_BASE_PRICE,
      image: '/bk2.jpeg',
      slug: '/zipup-hoodie-black',
      available: true,
      hasColors: true,
      blackFriday: true,
      comingSoon: false,
      onSale: false,
    },
    {
      id: 'awrah-cover-leggings',
      name: 'Awrah Cover Leggings',
      description: 'Modest coverage leggings designed to be worn under shorts or a thobe for full-day comfort and coverage',
      price: 140,
      originalPrice: 140,
      image: '/leggings1.jpeg',
      slug: '/awrah-cover-leggings',
      available: true,
      onSale: true,
    },
    {
      id: 'sweat',
      name: 'SCORPIONX TRACK PANTS MIDNIGHT BLUE',
      description: 'Premium quality track pants designed for comfort and style. Perfect for everyday wear.',
      price: 270,
      originalPrice: 350,
      image: '/pant2.png',
      slug: '/sweat',
      available: true,
      comingSoon: false,
      onSale: false,
    },
    {
      id: 'track-sweater',
      name: 'SCORPIONX ZIPUP HOODIE MIDNIGHT BLUE',
      description: 'Premium cropped zip-up hoodie designed for comfort and style. Perfect for everyday wear.',
      price: 250,
      originalPrice: 350,
      image: '/zipup3.png',
      slug: '/track-sweater',
      available: true,
      comingSoon: false,
      onSale: false,
    },
    {
      id: 'toji-sweatpants',
      name: 'Toji Sweatpants',
      description: 'Premium streetwear comfort meets Islamic modesty. Ultimate sweatpants designed for brothers who value both style and faith',
      price: 250,
      originalPrice: 320,
      image: '/34.jpeg',
      slug: '/toji-sweatpants',
      available: true,
      comingSoon: false,
      onSale: false,
    },
    {
      id: 'awrah-cover',
      name: 'Awrah Cover',
      description: 'Premium Islamic modest wear combining traditional values with modern streetwear aesthetics',
      price: 220,
      originalPrice: 250,
      image: '/aw1.jpeg',
      slug: '/awrah-cover',
      available: true,
      onSale: false,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header Section */}      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Our Collection
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Premium Moroccan streetwear & Islamic modest wear crafted by brothers, for brothers
          </p>
        </div>        {/* Products Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative bg-white rounded-lg overflow-hidden border-2 border-gray-200 hover:border-black transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col"
              >
              {/* Product Image */}
              <Link href={product.slug}>
                <div className="relative aspect-square overflow-hidden bg-gray-200">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  {product.comingSoon && (
                    <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full text-sm font-bold">
                      COMING SOON
                    </div>
                  )}
                  {product.blackFriday && (
                    <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full text-sm font-bold">
                      -{percentOff(product.originalPrice, product.price)}%
                    </div>
                  )}
                  {product.onSale && !product.comingSoon && (
                    <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                      SALE
                    </div>
                  )}
                </div>
              </Link>              {/* Product Info */}
              <div className="p-4 bg-white flex flex-col flex-1">
                <Link href={product.slug}>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-gray-700 transition-colors">
                    {product.name}
                  </h3>
                </Link>                <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
                  {product.description}
                </p>

                {product.blackFriday && (
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold text-gray-900">{product.price} DH</span>
                    <span className="text-sm text-gray-400 line-through">{product.originalPrice} DH</span>
                    <span className="rounded bg-red-600 px-1.5 py-0.5 text-xs font-bold text-white">
                      -{percentOff(product.originalPrice, product.price)}%
                    </span>
                  </div>
                )}

                {product.hasColors && (
                  <div className="flex gap-2 mb-4">
                    {TRACKSUIT_COLORS.map((color) => (
                      <Link
                        key={color.key}
                        href={color.key === 'black' ? product.slug : `${product.slug}?color=${color.key}`}
                        title={color.label}
                        aria-label={`${product.name} – ${color.label}`}
                        className="w-5 h-5 rounded-full border border-gray-300 hover:ring-2 hover:ring-black hover:ring-offset-1 transition"
                        style={{ backgroundColor: color.swatch }}
                      />
                    ))}
                  </div>
                )}

                {/* CTA Button */}
                {product.available ? (
                  <Link
                    href={product.slug}
                    className="block w-full bg-black text-white text-center py-2.5 rounded-lg font-bold text-sm hover:bg-gray-800 transition-colors mt-auto"
                  >
                    View Product
                  </Link>
                ) : (
                  <button
                    disabled
                    className="block w-full bg-gray-200 text-gray-500 text-center py-2.5 rounded-lg font-bold text-sm cursor-not-allowed mt-auto"
                  >
                    Coming Soon
                  </button>
                )}              </div>
            </div>
          ))}
          </div>
        </div>

        {/* More Coming Soon Section */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-12">
            <h2 className="text-3xl font-bold mb-4">More Premium Pieces Coming</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              We're continuously expanding our collection with more exclusive designs. 
              Follow us on Instagram to stay updated on new drops and releases.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
