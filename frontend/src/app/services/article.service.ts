import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Article } from '../models/article.model';

@Injectable({ providedIn: 'root' })
export class ArticleService {
    private apiUrl = '/api/articles';

    constructor(private http: HttpClient) {}

    getAll(page: number = 0, size: number = 10): Observable<any> {
        const params = new HttpParams().set('page', page).set('size', size);
        return this.http.get<any>(this.apiUrl, { params });
    }

    getArticlesByTicketId(ticketId: number, page: number = 0, size: number = 10): Observable<any> {
        const params = new HttpParams()
            .set('ticketId', ticketId)
            .set('page', page)
            .set('size', size);
        return this.http.get<any>(this.apiUrl, { params });
    }

    getArticleDetail(id: number): Observable<Article> {
        return this.http.get<Article>(`${this.apiUrl}/${id}`);
    }

    create(article: any): Observable<any> {
        return this.http.post<any>(this.apiUrl, article);
    }

    update(article: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/${article.id}`, article);
    }

    delete(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/${id}`);
    }
}

