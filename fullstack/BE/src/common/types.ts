export type PrescriptionRequestType = 'labReport' | 'renewal' | 'freeText';

export interface PrescriptionRequest {
  id: string;
  type: PrescriptionRequestType;
  senderName: string;
  timestampIso: string;
  syncDuration: string;
  message: string;
  isRead: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}

export type RenewalRequest = PrescriptionRequest;
export type RequestType = PrescriptionRequestType;

