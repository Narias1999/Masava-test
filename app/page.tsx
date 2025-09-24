'use client';

import { useState } from 'react';
import { useOrders } from '@/queries/useOrders';
import { OrdersTable } from '@/components/orders-table';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { SortBy, SortOrder } from '@/app/api/orders/types';
import { Summary } from '@/components/sumary';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortBy | undefined>(undefined);
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  
  const { data, isLoading, isError, error } = useOrders({ 
    keywords: searchQuery || undefined,
    sortBy,
    sortOrder
  });

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
            <p className="text-muted-foreground">
              Manage and view all your orders in one place.
            </p>
          </div>
          
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {
        !isError && (
          <Summary orders={data?.orders || []} />
        )
      }

      
      <OrdersTable 
        orders={data?.orders || []}
        isLoading={isLoading}
        isError={isError}
        error={error}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSortChange={(field, direction) => {
          setSortBy(field);
          setSortOrder(direction);
        }}
      />
    </div>
  );
}
