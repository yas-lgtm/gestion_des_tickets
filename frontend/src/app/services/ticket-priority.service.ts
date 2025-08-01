import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TicketPriority } from '../models/ticket-priority.model';

@Injectable({ providedIn: 'root' })
export class TicketPriorityService {
    private apiUrl = '/api/priorities';

    constructor(private http: HttpClient) {}

    getPriorities(): Observable<TicketPriority[]> {
        return this.http.get<TicketPriority[]>(this.apiUrl);
    }

    getPriorityDetail(id: number): Observable<TicketPriority> {
        return this.http.get<TicketPriority>(`${this.apiUrl}/${id}`);
    }
}