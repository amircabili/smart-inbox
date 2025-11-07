import { PrescriptionRequest, PaginatedResponse } from '../common/types';

export interface GetPrescriptionRequestsQuery {
  page: number;
  pageSize: number;
}

export interface GetPrescriptionRequestsResponse extends PaginatedResponse<PrescriptionRequest> {}

