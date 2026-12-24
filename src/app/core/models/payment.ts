
export interface Payment {
  id?: number;

  orderId: number;
  userId: number;

  paymentMethod:
    | 'CASH_ON_DELIVERY'
    | 'BKASH'
    | 'NAGAD'
    | 'CARD';

  transactionId?: string;

  amount: number;

  paymentStatus:
    | 'PENDING'
    | 'SUCCESS'
    | 'FAILED'
    | 'REFUNDED';

  paymentDate?: string;

  createdAt?: string;
  updatedAt?: string;
}
