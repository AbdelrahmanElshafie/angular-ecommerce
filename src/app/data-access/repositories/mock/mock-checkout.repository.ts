import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { CheckoutRepository } from '../interfaces/checkout.repository';
import {
  CreateOrderPayload,
  Order,
  OrderItem,
  OrderStatus,
  PaymentMethod,
  ShippingMethod,
  Cart,
  Address,
  User,
} from '../../models';

/**
 * Mock implementation of CheckoutRepository
 * Simulates payment processing and order creation
 */
@Injectable()
export class MockCheckoutRepository implements CheckoutRepository {
  private readonly CART_STORAGE_KEY = 'araak_cart';
  private readonly ORDERS_STORAGE_KEY = 'araak_orders';
  private readonly USER_STORAGE_KEY = 'araak_user';

  private shippingMethods: ShippingMethod[] = [
    {
      id: 'standard',
      name: { en: 'Standard Shipping', ar: 'الشحن العادي' },
      description: { en: 'Delivery in 5-7 business days', ar: 'التوصيل خلال 5-7 أيام عمل' },
      estimatedDays: '5-7',
      price: { amount: 10, currency: 'USD' },
    },
    {
      id: 'express',
      name: { en: 'Express Shipping', ar: 'الشحن السريع' },
      description: { en: 'Delivery in 2-3 business days', ar: 'التوصيل خلال 2-3 أيام عمل' },
      estimatedDays: '2-3',
      price: { amount: 25, currency: 'USD' },
    },
    {
      id: 'overnight',
      name: { en: 'Overnight Shipping', ar: 'الشحن خلال يوم واحد' },
      description: { en: 'Next business day delivery', ar: 'التوصيل في يوم العمل التالي' },
      estimatedDays: '1',
      price: { amount: 50, currency: 'USD' },
    },
  ];

  private paymentMethods: PaymentMethod[] = [
    {
      id: 'credit_card',
      type: 'credit_card',
      name: { en: 'Credit Card', ar: 'بطاقة ائتمان' },
    },
    {
      id: 'debit_card',
      type: 'debit_card',
      name: { en: 'Debit Card', ar: 'بطاقة خصم' },
    },
    {
      id: 'paypal',
      type: 'paypal',
      name: { en: 'PayPal', ar: 'باي بال' },
    },
    {
      id: 'cod',
      type: 'cash_on_delivery',
      name: { en: 'Cash on Delivery', ar: 'الدفع عند الاستلام' },
    },
  ];

  /**
   * Get available shipping methods
   */
  getShippingMethods(): Observable<ShippingMethod[]> {
    return of(this.shippingMethods).pipe(delay(this.getRandomDelay()));
  }

  /**
   * Get available payment methods
   */
  getPaymentMethods(): Observable<PaymentMethod[]> {
    return of(this.paymentMethods).pipe(delay(this.getRandomDelay()));
  }

  /**
   * Create order from cart and user selections
   */
  createOrder(payload: CreateOrderPayload): Observable<Order> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        // Get cart from localStorage
        const cart = this.getCartFromStorage();
        if (!cart || cart.items.length === 0) {
          throw new Error('Cart is empty');
        }

        // Get user from localStorage
        const user = this.getUserFromStorage();
        if (!user) {
          throw new Error('User not authenticated');
        }

        // Get addresses
        const shippingAddress = user.addresses?.find(
          (a) => a.id === payload.shippingAddressId
        );
        const billingAddress = user.addresses?.find(
          (a) => a.id === payload.billingAddressId
        );

        if (!shippingAddress || !billingAddress) {
          throw new Error('Invalid address');
        }

        // Get shipping method
        const shippingMethod = this.shippingMethods.find(
          (s) => s.id === payload.shippingMethodId
        );
        if (!shippingMethod) {
          throw new Error('Invalid shipping method');
        }

        // Get payment method
        const paymentMethod = this.paymentMethods.find(
          (p) => p.id === payload.paymentMethodId
        );
        if (!paymentMethod) {
          throw new Error('Invalid payment method');
        }

        // Create order items from cart items
        const orderItems: OrderItem[] = cart.items.map((item) => ({
          ...item,
          vendorId: item.product.vendorId,
          fulfillmentStatus: 'pending',
        }));

        // Generate order
        const now = new Date();
        const order: Order = {
          id: this.generateId(),
          orderNumber: this.generateOrderNumber(),
          userId: user.id,
          items: orderItems,
          totals: cart.totals,
          shippingAddress,
          billingAddress,
          shippingMethod,
          paymentMethod,
          status: 'pending',
          timeline: [
            {
              status: 'pending',
              timestamp: now,
              note: 'Order created',
            },
          ],
          notes: payload.notes,
          dates: {
            createdAt: now,
            updatedAt: now,
          },
        };

        // Save order
        this.saveOrder(order);

        // Clear cart after successful order
        localStorage.removeItem(this.CART_STORAGE_KEY);

        return order;
      })
    );
  }

  /**
   * Process payment for an order
   * In production, this would integrate with Stripe/PayPal
   */
  processPayment(orderId: string, paymentMethodId: string): Observable<Order> {
    return of(null).pipe(
      delay(this.getRandomDelay(500, 1500)), // Simulate longer payment processing
      map(() => {
        const order = this.getOrderById(orderId);
        if (!order) {
          throw new Error(`Order with ID ${orderId} not found`);
        }

        // Simulate payment processing
        // In real implementation, this would call Stripe/PayPal API

        // Simulate 90% success rate
        const isSuccess = Math.random() > 0.1;

        if (!isSuccess) {
          throw new Error('Payment processing failed. Please try again.');
        }

        // Update order status
        const now = new Date();
        order.status = 'confirmed';
        order.timeline.push({
          status: 'confirmed',
          timestamp: now,
          note: 'Payment processed successfully',
        });
        order.dates.updatedAt = now;

        // Update payment method with mock card details
        if (paymentMethodId === 'credit_card' || paymentMethodId === 'debit_card') {
          order.paymentMethod = {
            ...order.paymentMethod,
            last4: '4242',
            brand: 'Visa',
          };
        }

        // Update order items to processing
        order.items.forEach((item) => {
          item.fulfillmentStatus = 'processing';
        });

        // Save updated order
        this.saveOrder(order);

        return order;
      })
    );
  }

  /**
   * Helper: Get cart from localStorage
   */
  private getCartFromStorage(): Cart | null {
    const stored = localStorage.getItem(this.CART_STORAGE_KEY);
    if (stored) {
      const cart = JSON.parse(stored);
      cart.lastUpdated = new Date(cart.lastUpdated);
      return cart;
    }
    return null;
  }

  /**
   * Helper: Get user from localStorage
   */
  private getUserFromStorage(): User | null {
    const stored = localStorage.getItem(this.USER_STORAGE_KEY);
    if (stored) {
      const user = JSON.parse(stored);
      user.dates = {
        createdAt: new Date(user.dates.createdAt),
        updatedAt: new Date(user.dates.updatedAt),
      };
      return user;
    }
    return null;
  }

  /**
   * Helper: Get order by ID
   */
  private getOrderById(orderId: string): Order | null {
    const stored = localStorage.getItem(this.ORDERS_STORAGE_KEY);
    if (stored) {
      const orders: Order[] = JSON.parse(stored);
      const order = orders.find((o) => o.id === orderId);
      if (order) {
        order.dates.createdAt = new Date(order.dates.createdAt);
        order.dates.updatedAt = new Date(order.dates.updatedAt);
        order.timeline = order.timeline.map((t) => ({
          ...t,
          timestamp: new Date(t.timestamp),
        }));
        return order;
      }
    }
    return null;
  }

  /**
   * Helper: Save order to localStorage
   */
  private saveOrder(order: Order): void {
    const stored = localStorage.getItem(this.ORDERS_STORAGE_KEY);
    let orders: Order[] = stored ? JSON.parse(stored) : [];

    const existingIndex = orders.findIndex((o) => o.id === order.id);
    if (existingIndex >= 0) {
      orders[existingIndex] = order;
    } else {
      orders.push(order);
    }

    localStorage.setItem(this.ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }

  /**
   * Helper: Generate order number
   */
  private generateOrderNumber(): string {
    const prefix = 'ARK';
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.random().toString(36).substr(2, 4).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  }

  /**
   * Helper: Generate random delay
   */
  private getRandomDelay(min: number = 100, max: number = 300): number {
    return Math.floor(Math.random() * (max - min)) + min;
  }

  /**
   * Helper: Generate unique ID
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
