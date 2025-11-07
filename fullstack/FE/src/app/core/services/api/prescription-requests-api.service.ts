import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GetPrescriptionRequestsResponse, PrescriptionRequest, PrescriptionRequestType } from '../../models/prescription-request.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PrescriptionRequestsApiService {
  private http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/requests`;

  getRequests(page = 1, pageSize = 50): Observable<GetPrescriptionRequestsResponse> {
    const params = new HttpParams().set('page', page.toString()).set('pageSize', pageSize.toString());
    return this.http.get<GetPrescriptionRequestsResponse>(this.apiUrl, { params });
  }

  createRequest(request: Pick<PrescriptionRequest, 'type' | 'senderName' | 'message'>): Observable<PrescriptionRequest> {
    return this.http.post<PrescriptionRequest>(this.apiUrl, request);
  }

  updateRequest(id: string, updates: Partial<PrescriptionRequest>): Observable<PrescriptionRequest> {
    return this.http.put<PrescriptionRequest>(`${this.apiUrl}/${id}`, updates);
  }

  deleteRequest(id: string): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.apiUrl}/${id}`);
  }
}

