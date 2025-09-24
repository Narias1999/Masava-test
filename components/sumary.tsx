'use client';

import { Order } from '@/app/api/orders/types';
import { calculateOrderSummary, formatCurrency } from '@/lib/summary-utils';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface SummaryProps {
  orders: Order[];
}

export function Summary({ orders }: SummaryProps) {
  const summary = calculateOrderSummary(orders);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      {/* Total Orders Card */}
      <Card className="border-blue-200 bg-blue-50/50 dark:border-blue-800 dark:bg-blue-950/20">
        <CardHeader>
          <CardTitle className="text-blue-700 dark:text-blue-300 text-sm">
            Total Orders
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-xl font-bold text-blue-900 dark:text-blue-100">
            {summary.totalOrders}
          </div>
        </CardContent>
      </Card>

      {/* Total Amount Card */}
      <Card className="border-green-200 bg-green-50/50 dark:border-green-800 dark:bg-green-950/20">
        <CardHeader>
          <CardTitle className="text-green-700 dark:text-green-300 text-sm">
            Total Amount
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-xl font-bold text-green-900 dark:text-green-100">
            {formatCurrency(summary.totalAmount)}
          </div>
        </CardContent>
      </Card>

      {/* Status Breakdown Card */}
      <Card className="border-violet-200 bg-violet-50/50 dark:border-violet-800 dark:bg-violet-950/20">
        <CardHeader>
          <CardTitle className="text-violet-700 dark:text-violet-300 text-sm">
            Status Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-yellow-700 dark:text-yellow-300">Pending</span>
              <span className="font-semibold text-yellow-900 dark:text-yellow-100">
                {summary.statusCounts.pending}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-emerald-700 dark:text-emerald-300">Fulfilled</span>
              <span className="font-semibold text-emerald-900 dark:text-emerald-100">
                {summary.statusCounts.fulfilled}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-red-700 dark:text-red-300">Cancelled</span>
              <span className="font-semibold text-red-900 dark:text-red-100">
                {summary.statusCounts.cancelled}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
