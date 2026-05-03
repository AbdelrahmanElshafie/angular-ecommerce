import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Order, Pagination } from '../../models';

/**
 * Repository interface for order operations
 * Implementations: MockOrderRepository, FirebaseOrderRepository
 */
export interface OrderRepository {
  getOrders(
    userId: string,
    pagination?: Partial<Pagination>
  ): Observable<{ orders: Order[]; pagination: Pagination }>;

  getOrderById(orderId: string): Observable<Order>;

  getOrderByNumber(orderNumber: string): Observable<Order>;

  cancelOrder(orderId: string, reason?: string): Observable<Order>;
}

export const ORDER_REPOSITORY = new InjectionToken<OrderRepository>(
  'OrderRepository',
  {
    providedIn: 'root',
    factory: () => {
      throw new Error(
        'OrderRepository not provided! Make sure to configure the repository in app.config.ts'
      );
    },
  }
);
