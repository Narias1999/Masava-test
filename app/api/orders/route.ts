import { NextRequest, NextResponse } from 'next/server';
import data from './data.json';
import { filterAndSortOrders } from './utils';
import { OrdersQuerySchema } from './types';


export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const parsed = OrdersQuerySchema.safeParse({
    sort_by: sp.get('sort_by') || undefined,
    sort_order: sp.get('sort_order') || undefined,
    keywords: sp.get('keywords') || undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid query parameters', details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { sort_by, sort_order, keywords } = parsed.data;

  // For testing error state
  if (keywords === 'test_error') {
    return NextResponse.json(
      { error: 'Something went wrong, try again later' },
      { status: 400 },
    );
  }

  const result = filterAndSortOrders(data, {
    sort_by: sort_by,
    sort_order: (sort_order ?? 'asc'),
    keywords: keywords,
  });

  return NextResponse.json(result);
}


