import { Component, OnInit } from '@angular/core';
import { TicketService } from '../../services/ticket.service';
import { TicketPriorityService } from '../../services/ticket-priority.service';
import { TicketStateService } from '../../services/ticket-state.service';
import { TicketTypeService } from '../../services/ticket-type.service';
import { Ticket } from '../../models/ticket.model';
import { TicketPriority } from '../../models/ticket-priority.model';
import { TicketState } from '../../models/ticket-state.model';
import { TicketType } from '../../models/ticket-type.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  tickets: Ticket[] = [];
  filteredTickets: Ticket[] = [];
  priorities: TicketPriority[] = [];
  states: TicketState[] = [];
  types: TicketType[] = [];
  selectedStateId: number|null = null;
  selectedPriorityId: number|null = null;
  selectedTypeId: number|null = null;

  stats = {
    avgWaitTime: 0,
    avgProcessTime: 0,
    slaRespect: 0,
    mostFrequentType: '',
    avgTypeProcessTime: 0
  };

  constructor(
    private ticketService: TicketService,
    private priorityService: TicketPriorityService,
    private stateService: TicketStateService,
    private typeService: TicketTypeService
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.ticketService.getTickets({ page: 0, size: 100 }).subscribe(data => {
      this.tickets = data.content;
      this.filteredTickets = [...this.tickets];
      this.calculateStats();
    });
    this.priorityService.getPriorities().subscribe(data => this.priorities = data);
    this.stateService.getStates().subscribe(data => this.states = data);
    this.typeService.getTypes().subscribe(data => this.types = data);
  }

  // Méthodes pour les statistiques
  getPendingTickets(): number {
    return this.tickets.filter(ticket =>
      this.getStatusName(ticket.ticket_state_id) === 'En Attente'
    ).length;
  }

  getResolvedTickets(): number {
    return this.tickets.filter(ticket =>
      this.getStatusName(ticket.ticket_state_id) === 'Résolu'
    ).length;
  }

  getRecentTickets(): Ticket[] {
    return this.tickets
      .sort((a, b) => new Date(b.create_time).getTime() - new Date(a.create_time).getTime())
      .slice(0, 5);
  }

  // Méthodes pour les noms et classes
  getPriorityName(priorityId: number): string {
    const priority = this.priorities.find(p => p.id === priorityId);
    return priority ? priority.name : 'Non défini';
  }

  getPriorityClass(priorityId: number): string {
    const priority = this.priorities.find(p => p.id === priorityId);
    if (!priority) return '';
    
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
    
    // Mapping des états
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
    if (!state) return '';
    
    switch (state.name.toLowerCase()) {
      case 'nouveau':
      case 'new':
        return 'pending';
      case 'en cours':
      case 'in progress':
        return 'in-progress';
      case 'résolu':
      case 'resolved':
      case 'fermé':
      case 'closed':
        return 'resolved';
      default:
        return 'pending';
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  applyFilter() {
    this.filteredTickets = this.tickets.filter(t =>
      (!this.selectedStateId || t.ticket_state_id === this.selectedStateId) &&
      (!this.selectedPriorityId || t.ticket_priority_id === this.selectedPriorityId) &&
      (!this.selectedTypeId || t.type_id === this.selectedTypeId)
    );
    this.calculateStats();
  }

  calculateStats() {
    if (!this.filteredTickets.length) return;
    
    // Temps d'attente : différence entre create_time et change_time (en heures)
    const waitTimes = this.filteredTickets.map(t => {
      const created = new Date(t.create_time).getTime();
      const changed = new Date(t.change_time).getTime();
      return Math.max(0, (changed - created) / (1000 * 60 * 60));
    });
    
    // Temps de traitement : calcul basé sur create_time et change_time
    const processTimes = this.filteredTickets.map(t => {
      const created = new Date(t.create_time).getTime();
      const changed = new Date(t.change_time).getTime();
      return Math.ceil((changed - created) / (1000 * 60 * 60 * 24));
    });
    
    this.stats.avgWaitTime = Math.round(waitTimes.reduce((a,b) => a+b,0) / waitTimes.length);
    this.stats.avgProcessTime = Math.round(processTimes.reduce((a,b) => a+b,0) / processTimes.length);
    
    // Respect des délais SLA : tickets avec temps de traitement <= 2 jours (exemple SLA)
    this.stats.slaRespect = Math.round(100 * this.filteredTickets.filter(t => {
      const created = new Date(t.create_time).getTime();
      const changed = new Date(t.change_time).getTime();
      const processDays = Math.ceil((changed - created) / (1000 * 60 * 60 * 24));
      return processDays <= 2;
    }).length / this.filteredTickets.length);
    
    // Type le plus fréquent
    const typeCounts = this.filteredTickets.reduce((acc, t) => {
      if (t.type_id) {
        acc[t.type_id] = (acc[t.type_id] || 0) + 1;
      }
      return acc;
    }, {} as {[key:number]:number});
    
    const mostFrequentTypeId = Object.keys(typeCounts).reduce((a,b) => typeCounts[+a]>typeCounts[+b]?a:b);
    const mostFrequentType = this.types.find(t => t.id === +mostFrequentTypeId);
    this.stats.mostFrequentType = mostFrequentType ? mostFrequentType.name : '';
    
    // Durée moyenne pour le type le plus fréquent
    const typeProcessTimes = this.filteredTickets.filter(t => t.type_id === +mostFrequentTypeId).map(t => {
      const created = new Date(t.create_time).getTime();
      const changed = new Date(t.change_time).getTime();
      return Math.ceil((changed - created) / (1000 * 60 * 60 * 24));
    });
    this.stats.avgTypeProcessTime = typeProcessTimes.length ? Math.round(typeProcessTimes.reduce((a,b)=>a+b,0)/typeProcessTimes.length) : 0;
  }
}
