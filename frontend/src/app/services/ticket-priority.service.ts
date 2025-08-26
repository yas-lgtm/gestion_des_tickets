import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TicketPriority } from '../models/ticket-priority.model';

@Injectable({ providedIn: 'root' })
export class TicketPriorityService {
    private apiUrl = 'http://localhost:8080/api/priorities';

    constructor(private http: HttpClient) {}

    getPriorities(): Observable<TicketPriority[]> {
        return this.http.get<TicketPriority[]>(this.apiUrl);
    }

    getPriorityDetail(id: number): Observable<TicketPriority> {
        return this.http.get<TicketPriority>(`${this.apiUrl}/${id}`);
    }

    createPriority(priority: Partial<TicketPriority>): Observable<TicketPriority> {
        return this.http.post<TicketPriority>(this.apiUrl, priority);
    }

    updatePriority(id: number, priority: Partial<TicketPriority>): Observable<TicketPriority> {
        return this.http.put<TicketPriority>(`${this.apiUrl}/${id}`, priority);
    }

    deletePriority(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}