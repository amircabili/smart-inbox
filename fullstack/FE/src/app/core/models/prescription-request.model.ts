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

export interface PrescriptionReplyRequest {
  requestId: string;
  message: string;
}

export interface PrescriptionReplyResponse {
  success: boolean;
  message: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}

export interface GetPrescriptionRequestsResponse extends PaginatedResponse<PrescriptionRequest> {}

