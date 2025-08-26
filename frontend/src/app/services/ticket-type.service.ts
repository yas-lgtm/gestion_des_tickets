import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TicketType } from '../models/ticket-type.model';

@Injectable({ providedIn: 'root' })
export class TicketTypeService {
    private apiUrl ='http://localhost:8080/api/types';

    constructor(private http: HttpClient) {}

    getTypes(): Observable<TicketType[]> {
        return this.http.get<TicketType[]>(this.apiUrl);
    }

    getTypeDetail(id: number): Observable<TicketType> {
        return this.http.get<TicketType>(`${this.apiUrl}/${id}`);
    }

    createType(type: Partial<TicketType>): Observable<TicketType> {
        return this.http.post<TicketType>(this.apiUrl, type);
    }

    updateType(id: number, type: Partial<TicketType>): Observable<TicketType> {
        return this.http.put<TicketType>(`${this.apiUrl}/${id}`, type);
    }

    deleteType(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}