import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateOrderPayload, Order, PaymentMethod, ShippingMethod } from '../../models';

/**
 * Repository interface for checkout operations
 * Implementations: MockCheckoutRepository, FirebaseCheckoutRepository
 */
export interface CheckoutRepository {
  getShippingMethods(): Observable<ShippingMethod[]>;

  getPaymentMethods(): Observable<PaymentMethod[]>;

  createOrder(payload: CreateOrderPayload): Observable<Order>;

  /**
   * Process payment - In production, this would integrate with Stripe/PayPal
   * @param orderId - The order to process payment for
   * @param paymentMethodId - The payment method to use
   * @returns Payment result with order
   */
  processPayment(orderId: string, paymentMethodId: string): Observable<Order>;
}

export const CHECKOUT_REPOSITORY = new InjectionToken<CheckoutRepository>(
  'CheckoutRepository',
  {
    providedIn: 'root',
    factory: () => {
      throw new Error(
        'CheckoutRepository not provided! Make sure to configure the repository in app.config.ts'
      );
    },
  }
);
