import { PrescriptionRequest, PaginatedResponse } from '../common/types';
import { prescriptionRequests } from '../models/prescription-request.model';
import { GetPrescriptionRequestsQuery, GetPrescriptionRequestsResponse } from './prescription-request.interface';

class PrescriptionRequestService {
  private mockData: PrescriptionRequest[] = [...prescriptionRequests];

  getAllRequests(query: GetPrescriptionRequestsQuery): GetPrescriptionRequestsResponse {
    const { page, pageSize } = query;
    const total = this.mockData.length;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const items = this.mockData.slice(startIndex, endIndex);

    return {
      items,
      page,
      pageSize,
      total,
    };
  }

  getRequestById(id: string): PrescriptionRequest | undefined {
    return this.mockData.find((req) => req.id === id);
  }

  createRequest(requestData: Pick<PrescriptionRequest, 'type' | 'senderName' | 'message'>): PrescriptionRequest {
    const newRequest: PrescriptionRequest = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      type: requestData.type,
      senderName: requestData.senderName,
      timestampIso: new Date().toISOString(),
      syncDuration: '1 min.',
      message: requestData.message,
      isRead: false,
    };

    this.mockData.unshift(newRequest);
    return newRequest;
  }

  updateRequest(id: string, updates: Partial<PrescriptionRequest>): PrescriptionRequest | null {
    const index = this.mockData.findIndex((req) => req.id === id);
    if (index === -1) {
      return null;
    }

    this.mockData[index] = { ...this.mockData[index], ...updates };
    return this.mockData[index];
  }

  deleteRequest(id: string): boolean {
    const index = this.mockData.findIndex((req) => req.id === id);
    if (index === -1) {
      return false;
    }

    this.mockData.splice(index, 1);
    return true;
  }

  getRequestsByType(type: PrescriptionRequest['type']): PrescriptionRequest[] {
    return this.mockData.filter((req) => req.type === type);
  }
}

export const prescriptionRequestService = new PrescriptionRequestService();

