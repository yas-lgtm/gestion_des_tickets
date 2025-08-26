import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Service } from '../models/service.model';

@Injectable({ providedIn: 'root' })
export class ServiceService {
    private apiUrl = 'http://localhost:8080/api/services';

    constructor(private http: HttpClient) {}

    getServices(page: number = 0, size: number = 10): Observable<any> {
        // Paginated get
        return this.http.get<any>(this.apiUrl, { params: { page, size } });
    }

    getServiceDetail(id: number): Observable<Service> {
        return this.http.get<Service>(`${this.apiUrl}/${id}`);
    }

    createService(service: Partial<Service>): Observable<Service> {
        return this.http.post<Service>(this.apiUrl, service);
    }

    updateService(id: number, service: Partial<Service>): Observable<Service> {
        return this.http.put<Service>(`${this.apiUrl}/${id}`, service);
    }

    deleteService(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}