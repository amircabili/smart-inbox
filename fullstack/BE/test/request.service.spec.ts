import { describe, it, expect } from 'vitest';
import { prescriptionRequestService } from '../src/prescription-request/prescription-request.service';

describe('PrescriptionRequestService', () => {
  describe('getAllRequests', () => {
    it('should return paginated results', () => {
      const result = prescriptionRequestService.getAllRequests({ page: 1, pageSize: 10 });
      expect(result.items).toHaveLength(10);
      expect(result.page).toBe(1);
      expect(result.pageSize).toBe(10);
      expect(result.total).toBeGreaterThan(0);
    });

    it('should handle second page correctly', () => {
      const page1 = prescriptionRequestService.getAllRequests({ page: 1, pageSize: 10 });
      const page2 = prescriptionRequestService.getAllRequests({ page: 2, pageSize: 10 });
      expect(page2.items.length).toBeGreaterThan(0);
      expect(page2.page).toBe(2);
      expect(page1.items[0].id).not.toBe(page2.items[0].id);
    });

    it('should return empty array for page beyond data', () => {
      const result = prescriptionRequestService.getAllRequests({ page: 999, pageSize: 10 });
      expect(result.items).toHaveLength(0);
      expect(result.page).toBe(999);
    });

    it('should respect pageSize', () => {
      const result = prescriptionRequestService.getAllRequests({ page: 1, pageSize: 5 });
      expect(result.items.length).toBeLessThanOrEqual(5);
      expect(result.pageSize).toBe(5);
    });
  });

  describe('getRequestById', () => {
    it('should return request if found', () => {
      const all = prescriptionRequestService.getAllRequests({ page: 1, pageSize: 1 });
      const found = prescriptionRequestService.getRequestById(all.items[0].id);
      expect(found).toBeDefined();
      expect(found?.id).toBe(all.items[0].id);
    });

    it('should return undefined if not found', () => {
      const found = prescriptionRequestService.getRequestById('non-existent-id');
      expect(found).toBeUndefined();
    });
  });
});

