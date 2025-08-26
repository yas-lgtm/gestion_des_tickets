import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Queue } from '../models/queue.model';

@Injectable({ providedIn: 'root' })
export class QueueService {
    private apiUrl = 'http://localhost:8080/api/queues';

    constructor(private http: HttpClient) {}

    getQueues(): Observable<Queue[]> {
        return this.http.get<Queue[]>(this.apiUrl);
    }

    getQueueDetail(id: number): Observable<Queue> {
        return this.http.get<Queue>(`${this.apiUrl}/${id}`);
    }
}
