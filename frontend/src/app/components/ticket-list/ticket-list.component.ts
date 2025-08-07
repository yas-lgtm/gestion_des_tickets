import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TicketService } from '../../services/ticket.service';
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
    private router: Router
  ) {}

    ngOnInit() {
    this.loadData();
  }

  loadData() {
    // Load tickets
    this.ticketService.getTickets({ page: 0, size: 1000 }).subscribe(data => {
      this.tickets = data.content;
      this.applyFilters();
    });

    // Load reference data
    this.priorityService.getPriorities().subscribe(data => this.priorities = data);
    this.stateService.getStates().subscribe(data => this.states = data);
    this.typeService.getTypes().subscribe(data => this.types = data);
    this.queueService.getQueues().subscribe(data => this.queues = data);
  }

  applyFilters() {
    this.filteredTickets = this.tickets.filter(ticket => {
      // State filter
      if (this.selectedStateId && ticket.ticket_state_id !== this.selectedStateId) {
        return false;
      }
      
      // Priority filter
      if (this.selectedPriorityId && ticket.ticket_priority_id !== this.selectedPriorityId) {
        return false;
      }
      
      // Type filter
      if (this.selectedTypeId && ticket.type_id !== this.selectedTypeId) {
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

  // Calculate business days (simplified calculation)
  getBusinessDays(ticket: Ticket): number {
    if (!ticket.create_time || !ticket.change_time) return 0;
    
    const createDate = new Date(ticket.create_time);
    const changeDate = new Date(ticket.change_time);
    const diffTime = Math.abs(changeDate.getTime() - createDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
  }

  // Action methods
  createTicket() {
    this.router.navigate(['/tickets/new']);
  }

  viewTicket(ticket: Ticket) {
    this.router.navigate(['/tickets', ticket.id]);
  }

  editTicket(ticket: Ticket) {
    this.router.navigate(['/tickets', ticket.id, 'edit']);
  }

  deleteTicket(ticket: Ticket) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le ticket #${ticket.id} ?`)) {
      this.ticketService.deleteTicket(ticket.id).subscribe(() => {
        this.loadData();
      });
    }
    }
}
