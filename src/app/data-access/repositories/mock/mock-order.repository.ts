import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { OrderRepository } from '../interfaces/order.repository';
import { Order, Pagination } from '../../models';

/**
 * Mock implementation of OrderRepository
 * Manages orders stored in localStorage
 */
@Injectable()
export class MockOrderRepository implements OrderRepository {
  private readonly ORDERS_STORAGE_KEY = 'araak_orders';
  private readonly USER_STORAGE_KEY = 'araak_user';

  /**
   * Get user orders with pagination
   */
  getOrders(
    userId: string,
    pagination?: Partial<Pagination>
  ): Observable<{ orders: Order[]; pagination: Pagination }> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const allOrders = this.getOrdersFromStorage();

        // Filter orders for this user
        const userOrders = allOrders.filter((o) => o.userId === userId);

        // Sort by date (newest first)
        userOrders.sort(
          (a, b) =>
            b.dates.createdAt.getTime() - a.dates.createdAt.getTime()
        );

        // Apply pagination
        const page = pagination?.page || 1;
        const limit = pagination?.limit || 10;
        const total = userOrders.length;
        const totalPages = Math.ceil(total / limit);
        const start = (page - 1) * limit;
        const end = start + limit;

        return {
          orders: userOrders.slice(start, end),
          pagination: {
            page,
            limit,
            total,
            totalPages,
          },
        };
      })
    );
  }

  /**
   * Get order by ID
   */
  getOrderById(orderId: string): Observable<Order> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const orders = this.getOrdersFromStorage();
        const order = orders.find((o) => o.id === orderId);

        if (!order) {
          throw new Error(`Order with ID ${orderId} not found`);
        }

        return order;
      })
    );
  }

  /**
   * Get order by order number
   */
  getOrderByNumber(orderNumber: string): Observable<Order> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const orders = this.getOrdersFromStorage();
        const order = orders.find((o) => o.orderNumber === orderNumber);

        if (!order) {
          throw new Error(`Order with number ${orderNumber} not found`);
        }

        return order;
      })
    );
  }

  /**
   * Cancel an order
   */
  cancelOrder(orderId: string, reason?: string): Observable<Order> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const orders = this.getOrdersFromStorage();
        const order = orders.find((o) => o.id === orderId);

        if (!order) {
          throw new Error(`Order with ID ${orderId} not found`);
        }

        // Check if order can be cancelled
        if (
          order.status === 'cancelled' ||
          order.status === 'delivered' ||
          order.status === 'refunded'
        ) {
          throw new Error(`Order cannot be cancelled (status: ${order.status})`);
        }

        // Update order status
        const now = new Date();
        order.status = 'cancelled';
        order.timeline.push({
          status: 'cancelled',
          timestamp: now,
          note: reason || 'Order cancelled by customer',
        });
        order.dates.updatedAt = now;

        // Update fulfillment status for all items
        order.items.forEach((item) => {
          item.fulfillmentStatus = 'pending';
        });

        // Save updated order
        this.saveOrders(orders);

        return order;
      })
    );
  }

  /**
   * Helper: Get orders from localStorage
   */
  private getOrdersFromStorage(): Order[] {
    const stored = localStorage.getItem(this.ORDERS_STORAGE_KEY);
    if (!stored) {
      return [];
    }

    const orders = JSON.parse(stored);
    return orders.map((o: any) => ({
      ...o,
      dates: {
        createdAt: new Date(o.dates.createdAt),
        updatedAt: new Date(o.dates.updatedAt),
      },
      timeline: o.timeline.map((t: any) => ({
        ...t,
        timestamp: new Date(t.timestamp),
      })),
    }));
  }

  /**
   * Helper: Save orders to localStorage
   */
  private saveOrders(orders: Order[]): void {
    localStorage.setItem(this.ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }

  /**
   * Helper: Generate random delay between 100-300ms
   */
  private getRandomDelay(): number {
    return Math.floor(Math.random() * 200) + 100;
  }
}
