import { FilterSortOptions, Order, SortBy, SortOrder } from "./types";

function filterOrders (orders: Order[], keywords: string): Order[] {
  return orders.filter((o) => o.customer.toLowerCase().includes(keywords.toLowerCase().trim())); 
}

function sortOrders (orders: Order[], sort_by: SortBy, sort_order?: SortOrder): Order[] {
  const multiplier = sort_order === 'desc' ? -1 : 1; // default asc

  return [...orders].sort((a, b) => {
    let av = 0;
    let bv = 0;
    if (sort_by === 'total') {
      av = a.total;
      bv = b.total;
    } else if (sort_by === 'created_at') {
      av = new Date(a.createdAt).getTime();
      bv = new Date(b.createdAt).getTime();
    }

    if (av < bv) return -1 * multiplier;
    if (av > bv) return 1 * multiplier;
    return 0;
  });
}




export function filterAndSortOrders(orders: Order[], options: FilterSortOptions = {}): Order[] {
  const { sort_by, sort_order, keywords } = options;

  const filteredOrders = keywords ? filterOrders(orders, keywords) : orders;

  
  if (!sort_by) return filteredOrders;

  return sortOrders(filteredOrders, sort_by, sort_order);
}