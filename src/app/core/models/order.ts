
import { OrderItem } from './order-item';

export interface Order {
  id?: number;

  orderNumber: string;
  userId: number;

  items: OrderItem[];

  shippingAddressId: number;

  subtotal: number;
  shippingCharge: number;
  discount: number;
  totalAmount: number;

  orderStatus:
    | 'PENDING'
    | 'CONFIRMED'
    | 'PROCESSING'
    | 'SHIPPED'
    | 'DELIVERED'
    | 'CANCELLED';

  paymentStatus:
    | 'PENDING'
    | 'PAID'
    | 'FAILED'
    | 'REFUNDED';

  orderDate?: string;
  createdAt?: string;
  updatedAt?: string;
}
