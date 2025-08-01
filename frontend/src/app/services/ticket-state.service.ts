import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TicketState } from '../models/ticket-state.model';

@Injectable({ providedIn: 'root' })
export class TicketStateService {
    private apiUrl = '/api/states';

    constructor(private http: HttpClient) {}

    getStates(): Observable<TicketState[]> {
        return this.http.get<TicketState[]>(this.apiUrl);
    }

    getStateDetail(id: number): Observable<TicketState> {
        return this.http.get<TicketState>(`${this.apiUrl}/${id}`);
    }
}