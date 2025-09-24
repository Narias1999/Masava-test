import { filterAndSortOrders } from '../app/api/orders/utils';
import { Order, FilterSortOptions } from '../app/api/orders/types';

// Mock data for testing
const mockOrders: Order[] = [
  {
    id: '1',
    customer: 'John Doe',
    status: 'pending',
    total: 100.50,
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    customer: 'Jane Smith',
    status: 'fulfilled',
    total: 250.75,
    createdAt: '2024-01-14T14:20:00Z'
  },
  {
    id: '3',
    customer: 'Bob Johnson',
    status: 'cancelled',
    total: 75.25,
    createdAt: '2024-01-16T09:15:00Z'
  },
  {
    id: '4',
    customer: 'Alice Brown',
    status: 'pending',
    total: 300.00,
    createdAt: '2024-01-13T16:45:00Z'
  },
  {
    id: '5',
    customer: 'Charlie Wilson',
    status: 'fulfilled',
    total: 150.00,
    createdAt: '2024-01-17T11:30:00Z'
  }
];

describe('Orders Utils', () => {
  describe('filterAndSortOrders', () => {
    describe('filtering functionality', () => {
      it('should filter orders by customer name (case insensitive)', () => {
        const options: FilterSortOptions = { keywords: 'john' };
        const result = filterAndSortOrders(mockOrders, options);
        
        expect(result).toHaveLength(2);
        expect(result[0].customer).toBe('John Doe');
        expect(result[1].customer).toBe('Bob Johnson');
      });

      it('should filter orders by partial customer name', () => {
        const options: FilterSortOptions = { keywords: 'smith' };
        const result = filterAndSortOrders(mockOrders, options);
        
        expect(result).toHaveLength(1);
        expect(result[0].customer).toBe('Jane Smith');
      });

      it('should handle empty keywords by returning all orders', () => {
        const options: FilterSortOptions = { keywords: '' };
        const result = filterAndSortOrders(mockOrders, options);
        
        expect(result).toHaveLength(mockOrders.length);
        expect(result).toEqual(mockOrders);
      });

      it('should handle undefined keywords by returning all orders', () => {
        const options: FilterSortOptions = {};
        const result = filterAndSortOrders(mockOrders, options);
        
        expect(result).toHaveLength(mockOrders.length);
        expect(result).toEqual(mockOrders);
      });

      it('should trim whitespace from keywords', () => {
        const options: FilterSortOptions = { keywords: '  alice  ' };
        const result = filterAndSortOrders(mockOrders, options);
        
        expect(result).toHaveLength(1);
        expect(result[0].customer).toBe('Alice Brown');
      });

      it('should return empty array when no matches found', () => {
        const options: FilterSortOptions = { keywords: 'nonexistent' };
        const result = filterAndSortOrders(mockOrders, options);
        
        expect(result).toHaveLength(0);
      });
    });

    describe('sorting functionality', () => {
      describe('sort by total', () => {
        it('should sort by total ascending by default', () => {
          const options: FilterSortOptions = { sort_by: 'total' };
          const result = filterAndSortOrders(mockOrders, options);
          
          expect(result).toHaveLength(mockOrders.length);
          expect(result[0].total).toBe(75.25); // Bob Johnson
          expect(result[1].total).toBe(100.50); // John Doe
          expect(result[2].total).toBe(150.00); // Charlie Wilson
          expect(result[3].total).toBe(250.75); // Jane Smith
          expect(result[4].total).toBe(300.00); // Alice Brown
        });

        it('should sort by total ascending when explicitly specified', () => {
          const options: FilterSortOptions = { sort_by: 'total', sort_order: 'asc' };
          const result = filterAndSortOrders(mockOrders, options);
          
          expect(result).toHaveLength(mockOrders.length);
          expect(result[0].total).toBe(75.25);
          expect(result[4].total).toBe(300.00);
        });

        it('should sort by total descending', () => {
          const options: FilterSortOptions = { sort_by: 'total', sort_order: 'desc' };
          const result = filterAndSortOrders(mockOrders, options);
          
          expect(result).toHaveLength(mockOrders.length);
          expect(result[0].total).toBe(300.00); // Alice Brown
          expect(result[1].total).toBe(250.75); // Jane Smith
          expect(result[2].total).toBe(150.00); // Charlie Wilson
          expect(result[3].total).toBe(100.50); // John Doe
          expect(result[4].total).toBe(75.25); // Bob Johnson
        });
      });

      describe('sort by created_at', () => {
        it('should sort by created_at ascending by default', () => {
          const options: FilterSortOptions = { sort_by: 'created_at' };
          const result = filterAndSortOrders(mockOrders, options);
          
          expect(result).toHaveLength(mockOrders.length);
          // Should be sorted by date ascending (oldest first)
          expect(result[0].createdAt).toBe('2024-01-13T16:45:00Z'); // Alice Brown
          expect(result[1].createdAt).toBe('2024-01-14T14:20:00Z'); // Jane Smith
          expect(result[2].createdAt).toBe('2024-01-15T10:30:00Z'); // John Doe
          expect(result[3].createdAt).toBe('2024-01-16T09:15:00Z'); // Bob Johnson
          expect(result[4].createdAt).toBe('2024-01-17T11:30:00Z'); // Charlie Wilson
        });

        it('should sort by created_at ascending when explicitly specified', () => {
          const options: FilterSortOptions = { sort_by: 'created_at', sort_order: 'asc' };
          const result = filterAndSortOrders(mockOrders, options);
          
          expect(result).toHaveLength(mockOrders.length);
          expect(result[0].createdAt).toBe('2024-01-13T16:45:00Z');
          expect(result[4].createdAt).toBe('2024-01-17T11:30:00Z');
        });

        it('should sort by created_at descending', () => {
          const options: FilterSortOptions = { sort_by: 'created_at', sort_order: 'desc' };
          const result = filterAndSortOrders(mockOrders, options);
          
          expect(result).toHaveLength(mockOrders.length);
          // Should be sorted by date descending (newest first)
          expect(result[0].createdAt).toBe('2024-01-17T11:30:00Z'); // Charlie Wilson
          expect(result[1].createdAt).toBe('2024-01-16T09:15:00Z'); // Bob Johnson
          expect(result[2].createdAt).toBe('2024-01-15T10:30:00Z'); // John Doe
          expect(result[3].createdAt).toBe('2024-01-14T14:20:00Z'); // Jane Smith
          expect(result[4].createdAt).toBe('2024-01-13T16:45:00Z'); // Alice Brown
        });
      });

      it('should not modify the original array', () => {
        const originalOrders = [...mockOrders];
        const options: FilterSortOptions = { sort_by: 'total', sort_order: 'desc' };
        
        filterAndSortOrders(mockOrders, options);
        
        expect(mockOrders).toEqual(originalOrders);
      });

      it('should return original order when no sort_by is specified', () => {
        const options: FilterSortOptions = {};
        const result = filterAndSortOrders(mockOrders, options);
        
        expect(result).toEqual(mockOrders);
      });
    });

    describe('combined filtering and sorting', () => {
      it('should filter and then sort the results', () => {
        const options: FilterSortOptions = { 
          keywords: 'a', // Should match Alice Brown, Jane Smith, and Charlie Wilson
          sort_by: 'total', 
          sort_order: 'desc' 
        };
        const result = filterAndSortOrders(mockOrders, options);
        
        expect(result).toHaveLength(3);
        expect(result[0].customer).toBe('Alice Brown'); // Highest total (300.00)
        expect(result[1].customer).toBe('Jane Smith'); // Middle total (250.75)
        expect(result[2].customer).toBe('Charlie Wilson'); // Lowest total (150.00)
      });

      it('should filter first, then sort filtered results', () => {
        const options: FilterSortOptions = { 
          keywords: 'john', // Should match John Doe and Bob Johnson
          sort_by: 'created_at', 
          sort_order: 'asc' 
        };
        const result = filterAndSortOrders(mockOrders, options);
        
        expect(result).toHaveLength(2);
        expect(result[0].customer).toBe('John Doe'); // Earlier date
        expect(result[1].customer).toBe('Bob Johnson'); // Later date
      });

      it('should handle empty filtered results with sorting', () => {
        const options: FilterSortOptions = { 
          keywords: 'nonexistent',
          sort_by: 'total', 
          sort_order: 'desc' 
        };
        const result = filterAndSortOrders(mockOrders, options);
        
        expect(result).toHaveLength(0);
      });
    });

    describe('edge cases', () => {
      it('should handle empty orders array', () => {
        const options: FilterSortOptions = { sort_by: 'total' };
        const result = filterAndSortOrders([], options);
        
        expect(result).toHaveLength(0);
      });

      it('should handle orders with same total values', () => {
        const ordersWithSameTotal: Order[] = [
          {
            id: '1',
            customer: 'Customer A',
            status: 'pending',
            total: 100,
            createdAt: '2024-01-15T10:30:00Z'
          },
          {
            id: '2',
            customer: 'Customer B',
            status: 'pending',
            total: 100,
            createdAt: '2024-01-16T10:30:00Z'
          }
        ];
        
        const options: FilterSortOptions = { sort_by: 'total' };
        const result = filterAndSortOrders(ordersWithSameTotal, options);
        
        expect(result).toHaveLength(2);
        expect(result[0].total).toBe(100);
        expect(result[1].total).toBe(100);
      });

      it('should handle orders with same created_at values', () => {
        const ordersWithSameDate: Order[] = [
          {
            id: '1',
            customer: 'Customer A',
            status: 'pending',
            total: 100,
            createdAt: '2024-01-15T10:30:00Z'
          },
          {
            id: '2',
            customer: 'Customer B',
            status: 'pending',
            total: 200,
            createdAt: '2024-01-15T10:30:00Z'
          }
        ];
        
        const options: FilterSortOptions = { sort_by: 'created_at' };
        const result = filterAndSortOrders(ordersWithSameDate, options);
        
        expect(result).toHaveLength(2);
        expect(result[0].createdAt).toBe('2024-01-15T10:30:00Z');
        expect(result[1].createdAt).toBe('2024-01-15T10:30:00Z');
      });
    });
  });
});
