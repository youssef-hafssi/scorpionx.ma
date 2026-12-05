import { TRACKSUIT_COLORS } from './tracksuit-colors';

/**
 * Dynamic pricing utility for the product
 * Handles bulk pricing discounts based on quantity
 */

// Awrah Cover Pricing
export const calculatePrice = (quantity: number): number => {
  if (quantity === 1) return 220;
  if (quantity === 2) return 400;
  if (quantity === 3) return 580;
  if (quantity >= 4) return quantity * 190;
  return 220;
};

export const getPricePerItem = (quantity: number): number => {
  const totalPrice = calculatePrice(quantity);
  return totalPrice / quantity;
};

export const getPricingInfo = (quantity: number) => {
  const totalPrice = calculatePrice(quantity);
  const pricePerItem = getPricePerItem(quantity);
  const hasBulkDiscount = quantity > 1 && quantity <= 3;

  return {
    totalPrice,
    pricePerItem,
    hasBulkDiscount,
    quantity
  };
};

export const getPricingTable = () => {
  return [
    { quantity: 1, totalPrice: 220, pricePerItem: 220 },
    { quantity: 2, totalPrice: 400, pricePerItem: 200 },
    { quantity: 3, totalPrice: 580, pricePerItem: 193.33 },
    { quantity: '4+', totalPrice: 'varies', pricePerItem: 190 }
  ];
};

// Toji Sweatpants Pricing
export const calculateTojiPrice = (quantity: number): number => {
  if (quantity === 1) return 250;
  if (quantity === 2) return 460;
  if (quantity === 3) return 670;
  if (quantity >= 4) return (quantity * 210) + 40;
  return 250;
};

export const getTojiPricePerItem = (quantity: number): number => {
  const totalPrice = calculateTojiPrice(quantity);
  return totalPrice / quantity;
};

export const getTojiPricingInfo = (quantity: number) => {
  const totalPrice = calculateTojiPrice(quantity);
  const pricePerItem = getTojiPricePerItem(quantity);
  const hasBulkDiscount = quantity > 1 && quantity <= 3;

  return {
    totalPrice,
    pricePerItem,
    hasBulkDiscount,
    quantity
  };
};

export const getTojiPricingTable = () => {
  return [
    { quantity: 1, totalPrice: 250, pricePerItem: 250 },
    { quantity: 2, totalPrice: 460, pricePerItem: 230 },
    { quantity: 3, totalPrice: 670, pricePerItem: 223.33 },
    { quantity: '4+', totalPrice: 'varies', pricePerItem: 210 }
  ];
};

// Black Friday: track pants / zip-up hoodie are 10% off for 1 piece, 15% off from 2 pieces
export const TRACK_PANTS_BASE_PRICE = 270;
export const ZIPUP_HOODIE_BASE_PRICE = 250;
export const SINGLE_DISCOUNT = 0.10;
export const MULTI_DISCOUNT = 0.15;

export const getPieceDiscount = (quantity: number): number =>
  quantity >= 2 ? MULTI_DISCOUNT : SINGLE_DISCOUNT;

const discountedTotal = (basePrice: number, quantity: number): number => {
  if (quantity <= 0) return 0;
  return Math.round(basePrice * quantity * (1 - getPieceDiscount(quantity)));
};

// Sweat/Track Pants Pricing (1 = 239, 2 = 459, 3 = 689 ...)
export const TRACK_PANTS_SINGLE_PRICE = 239;
export const calculateSweatPrice = (quantity: number): number =>
  quantity === 1 ? TRACK_PANTS_SINGLE_PRICE : discountedTotal(TRACK_PANTS_BASE_PRICE, quantity);

export const getSweatPricePerItem = (quantity: number): number => {
  const totalPrice = calculateSweatPrice(quantity);
  return totalPrice / quantity;
};

// Track Sweater / Zip-up Hoodie Pricing (1 = 225, 2 = 425, 3 = 638 ...)
export const calculateTrackSweaterPrice = (quantity: number): number =>
  discountedTotal(ZIPUP_HOODIE_BASE_PRICE, quantity);

export const getTrackSweaterPricePerItem = (quantity: number): number => {
  const totalPrice = calculateTrackSweaterPrice(quantity);
  return totalPrice / quantity;
};

// Awrah Cover Leggings Pricing (1 = 140, 2 = 200, 3 = 280, each additional item after that = +80)
export const calculateLeggingsPrice = (quantity: number): number => {
  if (quantity === 1) return 140;
  if (quantity === 2) return 200;
  return 280 + (quantity - 3) * 80;
};

export const getLeggingsPricePerItem = (quantity: number): number => {
  const totalPrice = calculateLeggingsPrice(quantity);
  return totalPrice / quantity;
};

export const getLeggingsPricingInfo = (quantity: number) => {
  const totalPrice = calculateLeggingsPrice(quantity);
  const pricePerItem = getLeggingsPricePerItem(quantity);
  const hasBulkDiscount = quantity > 1;

  return {
    totalPrice,
    pricePerItem,
    hasBulkDiscount,
    quantity
  };
};

export const getLeggingsPricingTable = () => {
  return [
    { quantity: 1, totalPrice: 140, pricePerItem: 140 },
    { quantity: 2, totalPrice: 200, pricePerItem: 100 },
    { quantity: 3, totalPrice: 280, pricePerItem: 93.33 },
    { quantity: '4+', totalPrice: 'varies', pricePerItem: 'varies' }
  ];
};

// Track pants / zip-up hoodie colorways share the same pricing and bundle together
export const TRACK_PANTS_IDS = ['sweat', ...TRACKSUIT_COLORS.map((c) => c.pantsId)];
export const ZIPUP_HOODIE_IDS = ['track-sweater', ...TRACKSUIT_COLORS.map((c) => c.hoodieId)];

/// Bundle Configuration (Black Friday)
// Full set (hoodie + pants): 1 = 439, 2 = 799, 3 = 1349, then +350 per extra set
const BUNDLE_PRICES = [0, 439, 799, 1349];
const BUNDLE_ORIGINAL_PRICES = [0, 520, 1040, 1650];

export const TRACK_BUNDLE = {
  products: [...TRACK_PANTS_IDS, ...ZIPUP_HOODIE_IDS],
  bundlePrice: BUNDLE_PRICES[1], // Price for 1 bundle
  extraBundlePrice: 350, // Each set after the 3rd
  individualTotal: TRACK_PANTS_BASE_PRICE + ZIPUP_HOODIE_BASE_PRICE, // 520
};

export const calculateBundlePrice = (bundleCount: number): number => {
  if (bundleCount <= 0) return 0;
  if (bundleCount < BUNDLE_PRICES.length) return BUNDLE_PRICES[bundleCount];
  return BUNDLE_PRICES[3] + (bundleCount - 3) * TRACK_BUNDLE.extraBundlePrice;
};

// "Before" price shown struck through
export const calculateBundleOriginalPrice = (bundleCount: number): number => {
  if (bundleCount <= 0) return 0;
  if (bundleCount < BUNDLE_ORIGINAL_PRICES.length) return BUNDLE_ORIGINAL_PRICES[bundleCount];
  return BUNDLE_ORIGINAL_PRICES[3] + (bundleCount - 3) * TRACK_BUNDLE.individualTotal;
};

export const calculateBundleSavings = (bundleCount: number): number =>
  calculateBundleOriginalPrice(bundleCount) - calculateBundlePrice(bundleCount);

export const percentOff = (original: number, price: number): number =>
  original > 0 ? Math.round(((original - price) / original) * 100) : 0;

// Smart pricing calculator - applies correct pricing based on product ID
export const calculateProductPrice = (productId: string, quantity: number): number => {
  if (productId === 'toji-sweatpants') {
    return calculateTojiPrice(quantity);
  }
  if (TRACK_PANTS_IDS.includes(productId)) {
    return calculateSweatPrice(quantity);
  }
  if (ZIPUP_HOODIE_IDS.includes(productId)) {
    return calculateTrackSweaterPrice(quantity);
  }
  if (productId === 'awrah-cover-leggings') {
    return calculateLeggingsPrice(quantity);
  }
  // Default to Awrah Cover pricing for awrah-cover or any other product
  return calculatePrice(quantity);
};

const sumQuantities = (productQuantities: Record<string, number>, ids: string[]): number =>
  ids.reduce((sum, id) => sum + (productQuantities[id] || 0), 0);

// Number of complete pants + hoodie bundles in the cart (any colorway combination)
export const getTrackBundleCount = (productQuantities: Record<string, number>): number =>
  Math.min(
    sumQuantities(productQuantities, TRACK_PANTS_IDS),
    sumQuantities(productQuantities, ZIPUP_HOODIE_IDS)
  );

// Calculate cart total with bundle pricing
export const calculateCartTotalWithBundles = (
  productQuantities: Record<string, number>
): number => {
  const sweatQty = sumQuantities(productQuantities, TRACK_PANTS_IDS);
  const sweaterQty = sumQuantities(productQuantities, ZIPUP_HOODIE_IDS);

  // Calculate how many complete bundles we can make
  const completeBundles = Math.min(sweatQty, sweaterQty);
  
  // Calculate remaining items after bundles
  const remainingSweat = sweatQty - completeBundles;
  const remainingSweater = sweaterQty - completeBundles;
  
  // Calculate bundle total using the bundle pricing function
  let total = calculateBundlePrice(completeBundles);
  
  // Add remaining individual items at their full price (using bulk pricing)
  if (remainingSweat > 0) {
    total += calculateSweatPrice(remainingSweat);
  }
  if (remainingSweater > 0) {
    total += calculateTrackSweaterPrice(remainingSweater);
  }
  
  // Add other products
  Object.entries(productQuantities).forEach(([productId, qty]) => {
    if (!TRACK_BUNDLE.products.includes(productId) && qty > 0) {
      total += calculateProductPrice(productId, qty);
    }
  });
  
  return total;
};

export const getProductPricePerItem = (productId: string, quantity: number): number => {
  const totalPrice = calculateProductPrice(productId, quantity);
  return totalPrice / quantity;
};
