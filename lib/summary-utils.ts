import { Order } from '@/app/api/orders/types';

export interface OrderSummary {
  totalOrders: number;
  totalAmount: number;
  statusCounts: {
    pending: number;
    fulfilled: number;
    cancelled: number;
  };
}

export function calculateOrderSummary(orders: Order[]): OrderSummary {
  const totalOrders = orders.length;
  
  const totalAmount = orders.reduce((sum, order) => sum + order.total, 0);
  
  const statusCounts = orders.reduce(
    (counts, order) => {
      switch (order.status) {
        case 'pending':
          counts.pending += 1;
          break;
        case 'fulfilled':
          counts.fulfilled += 1;
          break;
        case 'cancelled':
          counts.cancelled += 1;
          break;
        default:
          // Handle any other status values
          break;
      }
      return counts;
    },
    { pending: 0, fulfilled: 0, cancelled: 0 }
  );

  return {
    totalOrders,
    totalAmount,
    statusCounts,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}
