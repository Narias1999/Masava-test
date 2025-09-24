"use client"

import { Order, SortBy, SortOrder } from "@/app/api/orders/types"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "./empty-state"
import { ErrorState } from "./error-state"
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react"

interface OrdersTableProps {
  orders: Order[]
  isLoading: boolean
  isError: boolean
  error?: Error | null
  sortBy?: SortBy
  sortOrder?: SortOrder
  onSortChange: (field: SortBy | undefined, direction: SortOrder) => void
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'pending':
      return 'text-yellow-600 bg-yellow-50'
    case 'fulfilled':
      return 'text-green-600 bg-green-50'
    case 'cancelled':
      return 'text-red-600 bg-red-50'
    default:
      return 'text-gray-600 bg-gray-50'
  }
}

export function OrdersTable({ orders, isLoading, isError, error, sortBy, sortOrder, onSortChange }: OrdersTableProps) {
  const handleSort = (field: SortBy) => {
    if (sortBy === field) {
      // If clicking the same field, cycle through: asc -> desc -> undefined
      if (sortOrder === 'asc') {
        onSortChange(field, 'desc')
      } else if (sortOrder === 'desc') {
        onSortChange(undefined, 'asc')
      }
    } else {
      // If clicking a different field, start with ascending
      onSortChange(field, 'asc')
    }
  }

  const getSortIcon = (field: SortBy) => {
    if (sortBy !== field) {
      return <ChevronsUpDown className="h-4 w-4 text-gray-400" />
    }
    
    if (sortOrder === 'asc') {
      return <ChevronUp className="h-4 w-4 text-gray-600" />
    } else {
      return <ChevronDown className="h-4 w-4 text-gray-600" />
    }
  }

  if (isError) {
    return (
      <ErrorState error={error} />
    )
  }

  if (!isLoading && (!orders || orders.length === 0)) {
    return (
      <EmptyState />
    )
  }

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead 
                className="cursor-pointer hover:bg-gray-50 select-none"
                onClick={() => handleSort('total')}
              >
                <div className="flex items-center gap-2">
                  Total
                  {getSortIcon('total')}
                </div>
              </TableHead>
              <TableHead 
                className="cursor-pointer hover:bg-gray-50 select-none"
                onClick={() => handleSort('created_at')}
              >
                <div className="flex items-center gap-2">
                  Created At
                  {getSortIcon('created_at')}
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {
              isLoading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  </TableRow>
                ))
              ) : (
                orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium  capitalize ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </TableCell>
                    <TableCell className="font-medium">{formatCurrency(order.total)}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(order.createdAt)}</TableCell>
                  </TableRow>
                ))
              )
            }
          </TableBody>
        </Table>
      </div>
    </div>
  )
}