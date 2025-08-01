import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
    selector: 'app-stats',
    templateUrl: './stats.component.html'
})
export class StatsComponent implements OnInit {
    stats: any;

    constructor(private http: HttpClient) {}

    ngOnInit() {
        this.http.get('/api/stats/global').subscribe(data => this.stats = data);
    }
}
