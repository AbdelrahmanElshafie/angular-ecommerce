import { DateInfo, LocalizedString, Price } from './common.model';
import { Address } from './user.model';
import { CartItem, CartTotals } from './cart.model';

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  items: OrderItem[];
  totals: CartTotals;
  shippingAddress: Address;
  billingAddress: Address;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  timeline: OrderTimeline[];
  notes?: string;
  dates: DateInfo;
}

export interface OrderItem extends CartItem {
  vendorId: string;
  fulfillmentStatus: 'pending' | 'processing' | 'shipped' | 'delivered';
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export interface OrderTimeline {
  status: OrderStatus;
  timestamp: Date;
  note?: string;
}

export interface ShippingMethod {
  id: string;
  name: LocalizedString;
  description?: LocalizedString;
  estimatedDays: string; // e.g., "3-5"
  price: Price;
}

export interface PaymentMethod {
  id: string;
  type: 'credit_card' | 'debit_card' | 'paypal' | 'cash_on_delivery';
  name: LocalizedString;
  last4?: string; // Last 4 digits for card
  brand?: string; // e.g., "Visa", "Mastercard"
}

export interface CreateOrderPayload {
  cartId: string;
  shippingAddressId: string;
  billingAddressId: string;
  shippingMethodId: string;
  paymentMethodId: string;
  notes?: string;
}
