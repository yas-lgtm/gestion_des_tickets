import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CustomerUser } from '../models/customer-user.model';

@Injectable({ providedIn: 'root' })
export class CustomerUserService {
    private apiUrl = 'http://localhost:8080/api/customer-users';

    constructor(private http: HttpClient) {}

    getCustomerUsers(): Observable<CustomerUser[]> {
        return this.http.get<CustomerUser[]>(this.apiUrl);
    }

    getCustomerUserDetail(id: number): Observable<CustomerUser> {
        return this.http.get<CustomerUser>(`${this.apiUrl}/${id}`);
    }
}