import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TicketPriorityService } from '../../services/ticket-priority.service';
import { TicketPriority } from '../../models/ticket-priority.model';

@Component({
  selector: 'app-ticket-priority',
  templateUrl: './ticket-priority.component.html',
  styleUrls: ['./ticket-priority.component.css'],
  providers: [DatePipe]
})
export class TicketPriorityComponent implements OnInit {
  priorities: TicketPriority[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private ticketPriorityService: TicketPriorityService,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.loadPriorities();
  }

  loadPriorities(): void {
    this.loading = true;
    this.error = null;

    this.ticketPriorityService.getPriorities()
      .subscribe({
        next: (priorities) => {
          this.priorities = priorities;
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Erreur lors du chargement des priorités';
          this.loading = false;
          console.error('Error loading priorities:', error);
        }
      });
  }

  getPriorityClass(name: string): string {
    switch (name.toLowerCase()) {
      case 'haute':
      case 'high':
        return 'high-priority';
      case 'moyenne':
      case 'medium':
        return 'medium-priority';
      case 'basse':
      case 'low':
        return 'low-priority';
      default:
        return 'medium-priority';
    }
  }

  formatDate(date: string | null): string {
    if (!date) return 'N/A';
    try {
      const parsedDate = new Date(date);
      if (isNaN(parsedDate.getTime())) return 'N/A';
      return this.datePipe.transform(parsedDate, 'dd/MM/yyyy HH:mm', 'UTC+1') || 'N/A';
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'N/A';
    }
  }
}
