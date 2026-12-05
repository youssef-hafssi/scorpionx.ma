'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';
import { calculateBundlePrice, calculateBundleOriginalPrice, percentOff, TRACK_BUNDLE } from '@/lib/pricing';
import { ColorSelector } from '@/components/color-selector';
import {
  TRACKSUIT_COLORS,
  TRACKSUIT_SIZES,
  TracksuitColor,
  readColorFromUrl,
  writeColorToUrl,
} from '@/lib/tracksuit-colors';

interface StockInfo {
  available: boolean;
  quantity: number;
}

type StockMap = Record<string, StockInfo>;

const PRODUCT_NAME = 'SCORPIONX TRACKPANTS BAGGY + ZIPUP HOODIE CROPPED';
const ensembleHoodieName = (c: TracksuitColor) => `SCORPIONX ZIPUP HOODIE CROPPED ${c.label.toUpperCase()}`;
const ensemblePantsName = (c: TracksuitColor) => `SCORPIONX TRACKPANTS BAGGY ${c.label.toUpperCase()}`;

const HOODIE_PRICE = 250;
const PANTS_PRICE = 270;

const DESCRIPTION = `SCORPIONX ZIPUP HOODIE CROPPED + SCORPIONX TRACKPANTS BAGGY, the full set in one size

• Fit: Baggy / Comfortable
• Hoodie: Cropped zip-up with drawstring hood
• Pants: Baggy fit, elastic waistband with drawstring
• Use: Multi-purpose (Basic / Streetwear / Casual)
• Comfort: Soft fabric with natural stretch for all-day wear
• Care: Machine wash cold – Do not bleach – Iron low
• Gender: Unisex`;

const SIZE_GUIDES = [
  { label: 'Hoodie – Medium', image: '/black-hoodie-medium.jpg' },
  { label: 'Hoodie – Large', image: '/black-hoodie-large.jpg' },
  { label: 'Hoodie – XL', image: '/black-hoodie-xlarge.jpg' },
  { label: 'Pants – Medium', image: '/black-pants-medium.jpg' },
  { label: 'Pants – Large', image: '/black-pants-large.jpg' },
  { label: 'Pants – XL', image: '/black-pants-xlarge.jpg' },
];

async function fetchStock(productId: string): Promise<StockMap> {
  try {
    const res = await fetch(`/api/product-stock?productId=${productId}`);
    if (!res.ok) return {};
    const data = await res.json();
    return data.stockInfo || {};
  } catch {
    return {};
  }
}

export default function TracksuitEnsemblePage() {
  const { addItem } = useCart();
  const [color, setColor] = useState<TracksuitColor>(TRACKSUIT_COLORS[0]);
  const [mainImage, setMainImage] = useState(TRACKSUIT_COLORS[0].ensembleImages[0]);
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [hoodieStock, setHoodieStock] = useState<StockMap>({});
  const [pantsStock, setPantsStock] = useState<StockMap>({});
  const [stockLoading, setStockLoading] = useState(true);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [openSection, setOpenSection] = useState<'info' | 'size' | null>(null);

  const selectColor = (next: TracksuitColor, updateUrl = true) => {
    setColor(next);
    setMainImage(next.ensembleImages[0]);
    setSize('');
    setQuantity(1);
    if (updateUrl) writeColorToUrl(next.key);
  };

  useEffect(() => {
    const fromUrl = readColorFromUrl();
    if (fromUrl.key !== TRACKSUIT_COLORS[0].key) selectColor(fromUrl, false);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setStockLoading(true);
    Promise.all([fetchStock(color.hoodieId), fetchStock(color.pantsId)]).then(([h, p]) => {
      if (cancelled) return;
      setHoodieStock(h);
      setPantsStock(p);
      setStockLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [color]);

  // A size is available only when both the hoodie and the pants are in stock in it
  const isSizeAvailable = (s: string) =>
    !stockLoading && !!hoodieStock[s]?.available && !!pantsStock[s]?.available;

  const maxQuantity = size
    ? Math.min(hoodieStock[size]?.quantity ?? 0, pantsStock[size]?.quantity ?? 0)
    : 99;

  const allSoldOut = !stockLoading && TRACKSUIT_SIZES.every((s) => !isSizeAvailable(s));

  const totalPrice = calculateBundlePrice(quantity);
  const originalPrice = calculateBundleOriginalPrice(quantity);

  const handleAddToCart = () => {
    if (!size) {
      alert('Please select a size');
      return;
    }
    if (!isSizeAvailable(size)) {
      alert('Selected size is out of stock');
      return;
    }
    if (quantity > maxQuantity) {
      alert(`Only ${maxQuantity} available in size ${size}`);
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addItem({
        id: color.hoodieId,
        name: ensembleHoodieName(color),
        price: HOODIE_PRICE,
        originalPrice: 350,
        image: color.hoodieImages[0],
        description: '',
        sizes: TRACKSUIT_SIZES,
        selectedSize: size,
        isBundle: true,
      });
      addItem({
        id: color.pantsId,
        name: ensemblePantsName(color),
        price: PANTS_PRICE,
        originalPrice: 350,
        image: color.pantsImages[0],
        description: '',
        sizes: TRACKSUIT_SIZES,
        selectedSize: size,
        isBundle: true,
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
      <nav className="mb-4 text-sm text-gray-500">
        <Link href="/" className="hover:text-gray-700">Home</Link>
        <span className="mx-2">›</span>
        <Link href="/collection" className="hover:text-gray-700">Collection</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-700">{PRODUCT_NAME}</span>
      </nav>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Gallery */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div
            className="relative aspect-[4/5] overflow-hidden rounded-lg border cursor-zoom-in bg-gray-100"
            onClick={() => setIsZoomOpen(true)}
          >
            <Image
              src={mainImage}
              alt={`${PRODUCT_NAME} ${color.label}`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {color.ensembleImages.map((image, index) => (
              <button
                key={image}
                onClick={() => setMainImage(image)}
                className={`border-2 rounded-md overflow-hidden transition-colors ${
                  mainImage === image ? 'border-primary' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="aspect-square relative">
                  <Image
                    src={image}
                    alt={`${PRODUCT_NAME} ${color.label} - view ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 33vw, 16vw"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">{PRODUCT_NAME}</h1>
          <p className="mt-1 text-sm text-gray-600">Full set · {color.label}</p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold text-gray-900">{totalPrice} DH</span>
            <span className="text-lg text-gray-400 line-through">{originalPrice} DH</span>
            <span className="rounded bg-red-600 px-2 py-0.5 text-sm font-bold text-white">
              -{percentOff(originalPrice, totalPrice)}%
            </span>
          </div>
          <div className="text-sm font-medium text-red-600">
            You save {originalPrice - totalPrice} DH
          </div>

          <div className="mt-4 p-3 bg-gray-950 text-white rounded-lg">
            <h4 className="text-sm font-bold mb-2">💡 SPECIAL OFFER:</h4>
            <div className="grid grid-cols-1 gap-2 text-xs">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className={`flex justify-between items-center p-2 rounded ${
                    quantity === n ? 'bg-white/15 font-medium' : ''
                  }`}
                >
                  <span>{n} set{n > 1 ? 's' : ''}:</span>
                  <span className="flex items-center gap-2">
                    <span className="text-gray-400 line-through">{calculateBundleOriginalPrice(n)} DH</span>
                    <span className="font-bold">{calculateBundlePrice(n)} DH</span>
                    <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold">
                      -{percentOff(calculateBundleOriginalPrice(n), calculateBundlePrice(n))}%
                    </span>
                  </span>
                </div>
              ))}
              <div
                className={`flex justify-between p-2 rounded ${quantity > 3 ? 'bg-white/15 font-medium' : ''}`}
              >
                <span>4+ sets:</span>
                <span className="font-bold">+{TRACK_BUNDLE.extraBundlePrice} DH per extra set</span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <ColorSelector selected={color} onSelect={(c) => selectColor(c)} />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Size</label>
              <div className="flex gap-2 flex-wrap">
                {TRACKSUIT_SIZES.map((s) => {
                  const unavailable = !stockLoading && !isSizeAvailable(s);
                  const selected = size === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      disabled={unavailable}
                      onClick={() => {
                        setSize(s);
                        setQuantity(1);
                      }}
                      title={unavailable ? 'Out of stock' : 'Available'}
                      className={`min-w-[50px] h-[50px] text-sm font-medium border-2 transition-all ${
                        selected
                          ? 'bg-black text-white border-black'
                          : unavailable
                            ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed line-through'
                            : 'bg-white text-gray-900 border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center">
              <div
                className={`w-2 h-2 rounded-full mr-2 ${
                  stockLoading ? 'bg-gray-400 animate-pulse' : allSoldOut ? 'bg-red-500' : 'bg-green-500'
                }`}
              />
              <span
                className={`text-sm font-medium ${
                  stockLoading ? 'text-gray-500' : allSoldOut ? 'text-red-600' : 'text-green-600'
                }`}
              >
                {stockLoading
                  ? 'Checking availability...'
                  : allSoldOut
                    ? 'Currently out of stock'
                    : 'In Stock. Ready to Ship.'}
              </span>
            </div>

            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-700 font-medium">Quantity:</span>
              <div className="flex items-center border-2 rounded-md">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-2 py-1 border-r-2 hover:bg-gray-50"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-4 py-1 font-medium text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => (q < maxQuantity ? q + 1 : q))}
                  className="px-2 py-1 border-l-2 hover:bg-gray-50"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <Button
              onClick={handleAddToCart}
              size="lg"
              disabled={stockLoading || allSoldOut}
              className="w-full px-6 py-2 text-sm font-medium"
            >
              Add to Cart
            </Button>

            <div className="space-y-2">
              <div className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setOpenSection(openSection === 'info' ? null : 'info')}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"
                >
                  <h3 className="font-medium text-gray-900 uppercase tracking-wide">PRODUCT INFO</h3>
                  <span className={`transition-transform ${openSection === 'info' ? 'rotate-180' : ''}`}>▾</span>
                </button>
                {openSection === 'info' && (
                  <div className="px-6 pb-6 pt-4 border-t border-gray-200 text-sm text-gray-600 whitespace-pre-line leading-relaxed">
                    {DESCRIPTION}
                  </div>
                )}
              </div>
              <div className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setOpenSection(openSection === 'size' ? null : 'size')}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"
                >
                  <h3 className="font-medium text-gray-900 uppercase tracking-wide">SIZE GUIDE</h3>
                  <span className={`transition-transform ${openSection === 'size' ? 'rotate-180' : ''}`}>▾</span>
                </button>
                {openSection === 'size' && (
                  <div className="px-6 pb-6 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-4">All measurements are in cm unless noted otherwise.</p>
                    <div className="grid grid-cols-2 gap-4">
                      {SIZE_GUIDES.map((g) => (
                        <div key={g.image} className="border border-gray-200 rounded-lg overflow-hidden">
                          <div className="p-2 bg-gray-50 border-b text-center text-sm font-medium">{g.label}</div>
                          <div className="relative aspect-square">
                            <Image src={g.image} alt={g.label} fill className="object-contain p-2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setIsZoomOpen(false)}
        >
          <button
            onClick={() => setIsZoomOpen(false)}
            className="absolute top-4 right-4 text-white text-3xl"
            aria-label="Close zoom"
          >
            ×
          </button>
          <div className="relative w-full h-full max-w-4xl max-h-[90vh]">
            <Image src={mainImage} alt={PRODUCT_NAME} fill className="object-contain" sizes="100vw" />
          </div>
        </div>
      )}
    </div>
  );
}
