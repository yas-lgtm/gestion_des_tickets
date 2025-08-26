import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TicketHistory } from '../models/ticket-history.model';

@Injectable({ providedIn: 'root' })
export class TicketHistoryService {
  private apiUrl = 'http://localhost:8080/api/ticket-history';

  constructor(private http: HttpClient) {}

  getTicketHistories(params?: any): Observable<any> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== null) {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }
    return this.http.get<any>(this.apiUrl, { params: httpParams });
  }

  getTicketHistory(id: number): Observable<TicketHistory> {
    return this.http.get<TicketHistory>(`${this.apiUrl}/${id}`);
  }

  // Alias pour la compatibilité avec le composant TicketHistoryDetail
  getTicketHistoryById(id: string): Observable<TicketHistory> {
    return this.getTicketHistory(Number(id));
  }

  createTicketHistory(history: TicketHistory): Observable<TicketHistory> {
    return this.http.post<TicketHistory>(this.apiUrl, history);
  }

  updateTicketHistory(id: number, history: TicketHistory): Observable<TicketHistory> {
    return this.http.put<TicketHistory>(`${this.apiUrl}/${id}`, history);
  }

  deleteTicketHistory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
