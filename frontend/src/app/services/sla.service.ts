import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sla } from '../models/sla.model';

@Injectable({ providedIn: 'root' })
export class SlaService {
    private apiUrl = 'http://localhost:8080/api/slas';

    constructor(private http: HttpClient) {}

    getSlas(): Observable<Sla[]> {
        return this.http.get<Sla[]>(this.apiUrl);
    }

    getSlaDetail(id: number): Observable<Sla> {
        return this.http.get<Sla>(`${this.apiUrl}/${id}`);
    }
}