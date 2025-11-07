import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { PrescriptionRequestsApiService } from './prescription-requests-api.service';
import { GetPrescriptionRequestsResponse } from '../../models/prescription-request.model';

describe('PrescriptionRequestsApiService', () => {
  let service: PrescriptionRequestsApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PrescriptionRequestsApiService],
    });

    service = TestBed.inject(PrescriptionRequestsApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch requests with pagination', () => {
    const mockResponse: GetPrescriptionRequestsResponse = {
      items: [],
      page: 1,
      pageSize: 50,
      total: 0,
    };

    service.getRequests(1, 50).subscribe((response) => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne((request) => {
      return request.url.includes('/api/requests') && 
             request.params.get('page') === '1' && 
             request.params.get('pageSize') === '50';
    });
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should handle errors', () => {
    service.getRequests(1, 50).subscribe({
      next: () => fail('should have failed'),
      error: (error) => {
        expect(error.status).toBe(500);
      },
    });

    const req = httpMock.expectOne((request) => {
      return request.url.includes('/api/requests') && 
             request.params.get('page') === '1' && 
             request.params.get('pageSize') === '50';
    });
    req.flush('Server Error', { status: 500, statusText: 'Internal Server Error' });
  });
});

