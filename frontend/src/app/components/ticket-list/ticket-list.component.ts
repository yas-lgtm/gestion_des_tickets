import { Component, OnInit } from '@angular/core';
import { TicketService } from '../../services/ticket.service';
import { Ticket } from '../../models/ticket.model';

@Component({
    selector: 'app-ticket-list',
    templateUrl: './ticket-list.component.html'
})
export class TicketListComponent implements OnInit {
    tickets: Ticket[] = [];
    page = 0;
    size = 20;

    constructor(private ticketService: TicketService) {}

    ngOnInit() {
        this.loadTickets();
    }

    loadTickets() {
        this.ticketService.getTickets({ page: this.page, size: this.size })
            .subscribe(data => this.tickets = data.content);
    }
}
