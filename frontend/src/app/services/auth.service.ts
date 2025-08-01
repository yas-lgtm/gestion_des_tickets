import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { of, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

    // Static login for development/testing
    login(username: string, password: string): Observable<{ token: string }> {
        if (username === 'admin' && password === 'admin123') {
            return of({ token: 'static-token' });
        } else {
            return throwError(() => new Error('Invalid credentials'));
        }
    }

    logout() {
        localStorage.removeItem('token');
    }

    isAuthenticated(): boolean {
        return !!localStorage.getItem('token');
    }
}
