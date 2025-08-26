import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TicketState } from '../models/ticket-state.model';

@Injectable({ providedIn: 'root' })
export class TicketStateService {
    private apiUrl = 'http://localhost:8080/api/states';

    constructor(private http: HttpClient) {}

    getStates(): Observable<TicketState[]> {
        return this.http.get<TicketState[]>(this.apiUrl);
    }

    getStateDetail(id: number): Observable<TicketState> {
        return this.http.get<TicketState>(`${this.apiUrl}/${id}`);
    }

    createState(state: Partial<TicketState>): Observable<TicketState> {
        return this.http.post<TicketState>(this.apiUrl, state);
    }

    updateState(id: number, state: Partial<TicketState>): Observable<TicketState> {
        return this.http.put<TicketState>(`${this.apiUrl}/${id}`, state);
    }

    deleteState(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}