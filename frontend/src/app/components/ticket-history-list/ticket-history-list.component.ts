import { Component, Input, OnInit } from '@angular/core';
import { TicketHistoryService } from '../../services/ticket-history.service';
import { TicketHistory } from '../../models/ticket-history.model';

@Component({
    selector: 'app-ticket-history-list',
    templateUrl: './ticket-history-list.component.html'
})
export class TicketHistoryListComponent implements OnInit {
    @Input() ticketId!: number;
    history: TicketHistory[] = [];

    constructor(private ticketHistoryService: TicketHistoryService) {}

    ngOnInit() {
        if (this.ticketId) {
            this.ticketHistoryService.getHistoryByTicketId(this.ticketId)
                .subscribe(data => this.history = data.content);
        }
    }
}
