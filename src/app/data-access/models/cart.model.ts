import { Price } from './common.model';
import { Product, ProductVariant } from './product.model';

export interface Cart {
  id: string;
  userId?: string; // Optional for guest carts
  items: CartItem[];
  totals: CartTotals;
  promoCode?: PromoCode;
  lastUpdated: Date;
}

export interface CartItem {
  id: string;
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  price: Price;
  subtotal: Price;
}

export interface CartTotals {
  subtotal: Price;
  shipping: Price;
  tax: Price;
  discount: Price;
  total: Price;
}

export interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  appliedDiscount: Price;
}

export interface AddToCartPayload {
  productId: string;
  variantId?: string;
  quantity: number;
}

export interface UpdateCartItemPayload {
  itemId: string;
  quantity: number;
}
