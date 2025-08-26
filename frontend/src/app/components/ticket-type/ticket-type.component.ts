import { Component, OnInit } from '@angular/core';
import { TicketTypeService } from '../../services/ticket-type.service';
import { TicketType } from '../../models/ticket-type.model';

@Component({
  selector: 'app-ticket-type',
  templateUrl: './ticket-type.component.html',
  styleUrls: ['./ticket-type.component.css']
})
export class TicketTypeComponent implements OnInit {
  types: TicketType[] = [];
  loading = false;
  error: string | null = null;

  constructor(private ticketTypeService: TicketTypeService) {}

  ngOnInit(): void {
    this.loadTypes();
  }

  loadTypes(): void {
    this.loading = true;
    this.error = null;
    
    this.ticketTypeService.getTypes()
      .subscribe({
        next: (types) => {
          this.types = types;
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Erreur lors du chargement des types de ticket';
          this.loading = false;
          console.error('Error loading ticket types:', error);
        }
      });
  }
}
