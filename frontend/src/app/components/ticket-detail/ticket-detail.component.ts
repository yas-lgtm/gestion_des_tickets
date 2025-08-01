import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TicketService } from '../../services/ticket.service';
import { Ticket } from '../../models/ticket.model';

@Component({
    selector: 'app-ticket-detail',
    templateUrl: './ticket-detail.component.html'
})
export class TicketDetailComponent implements OnInit {
    ticket?: Ticket;

    constructor(
        private route: ActivatedRoute,
        private ticketService: TicketService
    ) {}

    ngOnInit() {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        this.ticketService.getTicketDetail(id)
            .subscribe(data => this.ticket = data);
    }
}
