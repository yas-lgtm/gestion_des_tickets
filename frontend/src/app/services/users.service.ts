import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Users } from '../models/users.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
    private apiUrl = 'http://localhost:8080/api/users';

    constructor(private http: HttpClient) {}

    getUsers(): Observable<Users[]> {
        return this.http.get<Users[]>(this.apiUrl);
    }

    getUserDetail(id: number): Observable<Users> {
        return this.http.get<Users>(`${this.apiUrl}/${id}`);
    }
}