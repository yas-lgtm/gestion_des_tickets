import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TicketService } from '../../services/ticket.service';
import { TicketDetailComponent } from '../ticket-detail/ticket-detail.component';
import { TicketPriorityService } from '../../services/ticket-priority.service';
import { TicketStateService } from '../../services/ticket-state.service';
import { TicketTypeService } from '../../services/ticket-type.service';
import { QueueService } from '../../services/queue.service';
import { Ticket } from '../../models/ticket.model';
import { TicketPriority } from '../../models/ticket-priority.model';
import { TicketState } from '../../models/ticket-state.model';
import { TicketType } from '../../models/ticket-type.model';
import { Queue } from '../../models/queue.model';

@Component({
    selector: 'app-ticket-list',
  templateUrl: './ticket-list.component.html',
  styleUrls: ['./ticket-list.component.css']
})
export class TicketListComponent implements OnInit {
  tickets: Ticket[] = [];
  filteredTickets: Ticket[] = [];
  priorities: TicketPriority[] = [];
  states: TicketState[] = [];
  types: TicketType[] = [];
  queues: Queue[] = [];
  
  // Filters
  selectedStateId: number | null = null;
  selectedPriorityId: number | null = null;
  selectedTypeId: number | null = null;
  searchTerm: string = '';
  
  // Pagination
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;
  
  // Math for template
  Math = Math;

  constructor(
    private ticketService: TicketService,
    private priorityService: TicketPriorityService,
    private stateService: TicketStateService,
    private typeService: TicketTypeService,
    private queueService: QueueService,
    private router: Router,
    private dialog: MatDialog
  ) {}

    ngOnInit() {
    this.loadData();
  }

  loadData() {
    // Load tickets
    this.ticketService.getTickets().subscribe(data => {
      this.tickets = data.content || data;
      this.applyFilters();
    });

    // Load reference data
    this.priorityService.getPriorities().subscribe(data => this.priorities = data);
    this.stateService.getStates().subscribe(data => this.states = data);
    this.typeService.getTypes().subscribe(data => this.types = data);
    this.queueService.getQueues().subscribe(data => {
      this.queues = data
      console.log('Queues loaded: ' + this.queues.length);
    });
  }

  applyFilters() {
    this.filteredTickets = this.tickets.filter(ticket => {
      // State filter
      if (this.selectedStateId && ticket.ticketStateId !== this.selectedStateId) {
        return false;
      }
      
      // Priority filter
      if (this.selectedPriorityId && ticket.ticketPriorityId !== this.selectedPriorityId) {
        return false;
      }
      
      // Type filter
      if (this.selectedTypeId && ticket.typeId !== this.selectedTypeId) {
        return false;
      }
      
      // Search filter
      if (this.searchTerm) {
        const search = this.searchTerm.toLowerCase();
        const title = ticket.title?.toLowerCase() || '';
        const tn = ticket.tn?.toLowerCase() || '';
        const id = ticket.id.toString();
        
        if (!title.includes(search) && !tn.includes(search) && !id.includes(search)) {
          return false;
        }
      }
      
      return true;
    });
    
    this.currentPage = 1;
    this.calculatePagination();
  }

  clearFilters() {
    this.selectedStateId = null;
    this.selectedPriorityId = null;
    this.selectedTypeId = null;
    this.searchTerm = '';
    this.applyFilters();
  }

  calculatePagination() {
    this.totalPages = Math.ceil(this.filteredTickets.length / this.pageSize);
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages || 1;
    }
  }

  getPaginatedTickets(): Ticket[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    return this.filteredTickets.slice(startIndex, endIndex);
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  // Helper methods for display
  getPriorityName(priorityId: number): string {
    const priority = this.priorities.find(p => p.id === priorityId);
    return priority ? priority.name : 'Non défini';
  }

  getPriorityClass(priorityId: number): string {
    const priority = this.priorities.find(p => p.id === priorityId);
    if (!priority) return 'medium';

    switch (priority.name.toLowerCase()) {
      case 'haute':
      case 'high':
        return 'high';
      case 'moyenne':
      case 'medium':
        return 'medium';
      case 'basse':
      case 'low':
        return 'low';
      default:
        return 'medium';
    }
  }

  getStatusName(stateId: number): string {
    const state = this.states.find(s => s.id === stateId);
    if (!state) return 'Non défini';

    switch (state.name.toLowerCase()) {
      case 'nouveau':
      case 'new':
        return 'En Attente';
      case 'en cours':
      case 'in progress':
        return 'En Cours';
      case 'résolu':
      case 'resolved':
        return 'Résolu';
      case 'fermé':
      case 'closed':
        return 'Fermé';
      default:
        return state.name;
    }
  }

  getStatusClass(stateId: number): string {
    const state = this.states.find(s => s.id === stateId);
    if (!state) return 'pending';

    switch (state.name.toLowerCase()) {
      case 'nouveau':
      case 'new':
        return 'pending';
      case 'en cours':
      case 'in progress':
        return 'in-progress';
      case 'résolu':
      case 'resolved':
        return 'resolved';
      case 'fermé':
      case 'closed':
        return 'closed';
      default:
        return 'pending';
    }
  }

  getTypeName(typeId: number | null): string {
    if (!typeId) return 'Non défini';
    const type = this.types.find(t => t.id === typeId);
    return type ? type.name : 'Non défini';
  }

  getQueueName(queueId: number): string {
    const queue = this.queues.find(q => q.id === queueId);
    console.log('Queue ID: ' + this.queues); // Debugging line
    return queue ? queue.name : 'Non défini';
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  // Use business days from backend
  getBusinessDays(ticket: Ticket): number {
    return ticket.businessDays || 0;
  }

  // Action methods
  viewTicket(ticket: Ticket) {
    const dialogRef = this.dialog.open(TicketDetailComponent, {
      width: '800px',
      maxHeight: '90vh',
      data: { ticket: ticket },
      panelClass: 'ticket-detail-dialog'
    });
  }
}
