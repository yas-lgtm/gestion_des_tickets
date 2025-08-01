import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Service } from '../models/service.model';

@Injectable({ providedIn: 'root' })
export class ServiceService {
    private apiUrl = '/api/services';

    constructor(private http: HttpClient) {}

    getServices(): Observable<Service[]> {
        return this.http.get<Service[]>(this.apiUrl);
    }

    getServiceDetail(id: number): Observable<Service> {
        return this.http.get<Service>(`${this.apiUrl}/${id}`);
    }
}