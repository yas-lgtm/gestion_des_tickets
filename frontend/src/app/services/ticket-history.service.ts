import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TicketHistory } from '../models/ticket-history.model';

@Injectable({ providedIn: 'root' })
export class TicketHistoryService {
    private apiUrl = '/api/ticket-history';

    constructor(private http: HttpClient) {}

    getHistoryByTicketId(ticketId: number, page: number = 0, size: number = 10): Observable<any> {
        const params = new HttpParams()
            .set('ticketId', ticketId)
            .set('page', page)
            .set('size', size);
        return this.http.get<any>(this.apiUrl, { params });
    }

    getHistoryDetail(id: number): Observable<TicketHistory> {
        return this.http.get<TicketHistory>(`${this.apiUrl}/${id}`);
    }
}
