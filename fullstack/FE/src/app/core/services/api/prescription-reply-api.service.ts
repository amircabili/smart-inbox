import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PrescriptionReplyRequest, PrescriptionReplyResponse } from '../../models/prescription-request.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PrescriptionReplyApiService {
  private http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/requests/reply`;

  sendReply(reply: PrescriptionReplyRequest): Observable<PrescriptionReplyResponse> {
    return this.http.post<PrescriptionReplyResponse>(this.apiUrl, reply);
  }
}

