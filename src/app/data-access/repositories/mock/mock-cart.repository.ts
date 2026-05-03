import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { CartRepository } from '../interfaces/cart.repository';
import {
  AddToCartPayload,
  Cart,
  CartItem,
  CartTotals,
  Price,
  Product,
  PromoCode,
  UpdateCartItemPayload,
} from '../../models';

/**
 * Mock implementation of CartRepository
 * Uses localStorage for cart persistence
 */
@Injectable()
export class MockCartRepository implements CartRepository {
  private readonly CART_STORAGE_KEY = 'araak_cart';
  private readonly PROMO_CODES_STORAGE_KEY = 'araak_promo_codes';
  private products: Product[] = [];
  private promoCodes: Map<string, PromoCode> = new Map();

  constructor() {
    this.loadMockData();
    this.initializePromoCodes();
  }

  /**
   * Load product data from fixtures
   */
  private loadMockData(): void {
    fetch('/assets/mocks/products.json')
      .then((res) => res.json())
      .then((data) => {
        this.products = data.map((p: any) => ({
          ...p,
          dates: {
            createdAt: new Date(p.dates.createdAt),
            updatedAt: new Date(p.dates.updatedAt),
          },
        }));
      })
      .catch(() => {
        this.products = [];
      });
  }

  /**
   * Initialize promo codes
   */
  private initializePromoCodes(): void {
    // Load from localStorage or use defaults
    const savedCodes = localStorage.getItem(this.PROMO_CODES_STORAGE_KEY);
    if (savedCodes) {
      const codes = JSON.parse(savedCodes);
      Object.keys(codes).forEach((key) => {
        this.promoCodes.set(key, codes[key]);
      });
    } else {
      // Default promo codes
      this.promoCodes.set('SAVE10', {
        code: 'SAVE10',
        discountType: 'percentage',
        discountValue: 10,
        appliedDiscount: { amount: 0, currency: 'USD' },
      });
      this.promoCodes.set('WELCOME20', {
        code: 'WELCOME20',
        discountType: 'percentage',
        discountValue: 20,
        appliedDiscount: { amount: 0, currency: 'USD' },
      });
      this.promoCodes.set('FLAT50', {
        code: 'FLAT50',
        discountType: 'fixed',
        discountValue: 50,
        appliedDiscount: { amount: 0, currency: 'USD' },
      });
    }
  }

  /**
   * Get cart from localStorage or create empty cart
   */
  getCart(userId?: string): Observable<Cart> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const cart = this.getCartFromStorage();
        return cart;
      })
    );
  }

  /**
   * Add item to cart
   */
  addItem(payload: AddToCartPayload): Observable<Cart> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const cart = this.getCartFromStorage();
        const product = this.products.find((p) => p.id === payload.productId);

        if (!product) {
          throw new Error(`Product with ID ${payload.productId} not found`);
        }

        // Check if item already exists
        const existingItem = cart.items.find(
          (item) =>
            item.product.id === payload.productId &&
            item.variant?.id === payload.variantId
        );

        if (existingItem) {
          // Update quantity
          existingItem.quantity += payload.quantity;
          existingItem.subtotal = this.calculateSubtotal(
            existingItem.price,
            existingItem.quantity
          );
        } else {
          // Add new item
          const variant = payload.variantId
            ? product.variants?.find((v) => v.id === payload.variantId)
            : undefined;

          const price = variant?.price || product.price;

          const newItem: CartItem = {
            id: this.generateId(),
            product,
            variant,
            quantity: payload.quantity,
            price,
            subtotal: this.calculateSubtotal(price, payload.quantity),
          };

          cart.items.push(newItem);
        }

        cart.lastUpdated = new Date();
        cart.totals = this.calculateTotals(cart);

        this.saveCartToStorage(cart);
        return cart;
      })
    );
  }

  /**
   * Update cart item quantity
   */
  updateItem(payload: UpdateCartItemPayload): Observable<Cart> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const cart = this.getCartFromStorage();
        const item = cart.items.find((i) => i.id === payload.itemId);

        if (!item) {
          throw new Error(`Cart item with ID ${payload.itemId} not found`);
        }

        if (payload.quantity <= 0) {
          // Remove item if quantity is 0 or negative
          cart.items = cart.items.filter((i) => i.id !== payload.itemId);
        } else {
          item.quantity = payload.quantity;
          item.subtotal = this.calculateSubtotal(item.price, item.quantity);
        }

        cart.lastUpdated = new Date();
        cart.totals = this.calculateTotals(cart);

        this.saveCartToStorage(cart);
        return cart;
      })
    );
  }

  /**
   * Remove item from cart
   */
  removeItem(itemId: string): Observable<Cart> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const cart = this.getCartFromStorage();
        cart.items = cart.items.filter((i) => i.id !== itemId);
        cart.lastUpdated = new Date();
        cart.totals = this.calculateTotals(cart);

        this.saveCartToStorage(cart);
        return cart;
      })
    );
  }

  /**
   * Clear all items from cart
   */
  clearCart(): Observable<Cart> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const cart = this.createEmptyCart();
        this.saveCartToStorage(cart);
        return cart;
      })
    );
  }

  /**
   * Apply promo code to cart
   */
  applyPromoCode(code: string): Observable<Cart> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const cart = this.getCartFromStorage();
        const promoCode = this.promoCodes.get(code.toUpperCase());

        if (!promoCode) {
          throw new Error(`Promo code ${code} is not valid`);
        }

        cart.promoCode = { ...promoCode };
        cart.lastUpdated = new Date();
        cart.totals = this.calculateTotals(cart);

        this.saveCartToStorage(cart);
        return cart;
      })
    );
  }

  /**
   * Remove promo code from cart
   */
  removePromoCode(): Observable<Cart> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const cart = this.getCartFromStorage();
        cart.promoCode = undefined;
        cart.lastUpdated = new Date();
        cart.totals = this.calculateTotals(cart);

        this.saveCartToStorage(cart);
        return cart;
      })
    );
  }

  /**
   * Helper: Get cart from localStorage
   */
  private getCartFromStorage(): Cart {
    const stored = localStorage.getItem(this.CART_STORAGE_KEY);
    if (stored) {
      const cart = JSON.parse(stored);
      cart.lastUpdated = new Date(cart.lastUpdated);
      cart.items = cart.items.map((item: any) => ({
        ...item,
        product: {
          ...item.product,
          dates: {
            createdAt: new Date(item.product.dates.createdAt),
            updatedAt: new Date(item.product.dates.updatedAt),
          },
        },
      }));
      return cart;
    }
    return this.createEmptyCart();
  }

  /**
   * Helper: Save cart to localStorage
   */
  private saveCartToStorage(cart: Cart): void {
    localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(cart));
  }

  /**
   * Helper: Create empty cart
   */
  private createEmptyCart(): Cart {
    const currency = 'USD';
    return {
      id: this.generateId(),
      items: [],
      totals: {
        subtotal: { amount: 0, currency },
        shipping: { amount: 0, currency },
        tax: { amount: 0, currency },
        discount: { amount: 0, currency },
        total: { amount: 0, currency },
      },
      lastUpdated: new Date(),
    };
  }

  /**
   * Helper: Calculate cart totals
   */
  private calculateTotals(cart: Cart): CartTotals {
    const currency = cart.items[0]?.price.currency || 'USD';

    // Calculate subtotal
    const subtotalAmount = cart.items.reduce(
      (sum, item) => sum + item.subtotal.amount,
      0
    );

    // Calculate discount
    let discountAmount = 0;
    if (cart.promoCode) {
      if (cart.promoCode.discountType === 'percentage') {
        discountAmount = (subtotalAmount * cart.promoCode.discountValue) / 100;
      } else {
        discountAmount = cart.promoCode.discountValue;
      }
      cart.promoCode.appliedDiscount = {
        amount: discountAmount,
        currency,
      };
    }

    // Calculate shipping (free for orders over $100, otherwise $10)
    const shippingAmount = subtotalAmount > 100 ? 0 : 10;

    // Calculate tax (10% of subtotal minus discount)
    const taxableAmount = subtotalAmount - discountAmount;
    const taxAmount = taxableAmount * 0.1;

    // Calculate total
    const totalAmount = subtotalAmount - discountAmount + shippingAmount + taxAmount;

    return {
      subtotal: { amount: this.roundPrice(subtotalAmount), currency },
      discount: { amount: this.roundPrice(discountAmount), currency },
      shipping: { amount: this.roundPrice(shippingAmount), currency },
      tax: { amount: this.roundPrice(taxAmount), currency },
      total: { amount: this.roundPrice(totalAmount), currency },
    };
  }

  /**
   * Helper: Calculate item subtotal
   */
  private calculateSubtotal(price: Price, quantity: number): Price {
    return {
      ...price,
      amount: this.roundPrice(price.amount * quantity),
    };
  }

  /**
   * Helper: Round price to 2 decimal places
   */
  private roundPrice(amount: number): number {
    return Math.round(amount * 100) / 100;
  }

  /**
   * Helper: Generate random delay between 100-300ms
   */
  private getRandomDelay(): number {
    return Math.floor(Math.random() * 200) + 100;
  }

  /**
   * Helper: Generate unique ID
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
