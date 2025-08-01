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
    this.ticketService.getTickets({ page: 0, size: 100 }).subscribe(data => {
      this.tickets = data.content;
      this.filteredTickets = [...this.tickets];
      this.calculateStats();
    });
    this.priorityService.getPriorities().subscribe(data => this.priorities = data);
    this.stateService.getStates().subscribe(data => this.states = data);
    this.typeService.getTypes().subscribe(data => this.types = data);
  }

  applyFilter() {
    this.filteredTickets = this.tickets.filter(t =>
      (!this.selectedStateId || t.ticketStateId === this.selectedStateId) &&
      (!this.selectedPriorityId || t.ticketPriorityId === this.selectedPriorityId) &&
      (!this.selectedTypeId || t.typeId === this.selectedTypeId)
    );
    this.calculateStats();
  }

  calculateStats() {
    if (!this.filteredTickets.length) return;
    // Temps d’attente : différence entre createTime et changeTime (en heures)
    const waitTimes = this.filteredTickets.map(t => {
      const created = new Date(t.createTime).getTime();
      const changed = new Date(t.changeTime).getTime();
      return Math.max(0, (changed - created) / (1000 * 60 * 60));
    });
    // Temps de traitement : businessDays
    const processTimes = this.filteredTickets.map(t => t.businessDays || 0);
    this.stats.avgWaitTime = Math.round(waitTimes.reduce((a,b) => a+b,0) / waitTimes.length);
    this.stats.avgProcessTime = Math.round(processTimes.reduce((a,b) => a+b,0) / processTimes.length);
    // Respect des délais SLA : tickets avec businessDays <= 2 (exemple SLA)
    this.stats.slaRespect = Math.round(100 * this.filteredTickets.filter(t => t.businessDays <= 2).length / this.filteredTickets.length);
    // Type le plus fréquent
    const typeCounts = this.filteredTickets.reduce((acc, t) => {
      acc[t.typeId] = (acc[t.typeId] || 0) + 1;
      return acc;
    }, {} as {[key:number]:number});
    const mostFrequentTypeId = Object.keys(typeCounts).reduce((a,b) => typeCounts[+a]>typeCounts[+b]?a:b);
    const mostFrequentType = this.types.find(t => t.id === +mostFrequentTypeId);
    this.stats.mostFrequentType = mostFrequentType ? mostFrequentType.name : '';
    // Durée moyenne pour le type le plus fréquent
    const typeProcessTimes = this.filteredTickets.filter(t => t.typeId === +mostFrequentTypeId).map(t => t.businessDays || 0);
    this.stats.avgTypeProcessTime = typeProcessTimes.length ? Math.round(typeProcessTimes.reduce((a,b)=>a+b,0)/typeProcessTimes.length) : 0;
  }
}
