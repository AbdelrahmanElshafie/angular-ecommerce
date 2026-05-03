import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { AddToCartPayload, Cart, PromoCode, UpdateCartItemPayload } from '../../models';

/**
 * Repository interface for cart operations
 * Implementations: MockCartRepository, FirebaseCartRepository
 */
export interface CartRepository {
  getCart(userId?: string): Observable<Cart>;

  addItem(payload: AddToCartPayload): Observable<Cart>;

  updateItem(payload: UpdateCartItemPayload): Observable<Cart>;

  removeItem(itemId: string): Observable<Cart>;

  clearCart(): Observable<Cart>;

  applyPromoCode(code: string): Observable<Cart>;

  removePromoCode(): Observable<Cart>;
}

export const CART_REPOSITORY = new InjectionToken<CartRepository>(
  'CartRepository',
  {
    providedIn: 'root',
    factory: () => {
      throw new Error(
        'CartRepository not provided! Make sure to configure the repository in app.config.ts'
      );
    },
  }
);
