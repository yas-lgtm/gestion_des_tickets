import { Component, OnInit, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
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
  selector: 'app-ticket-detail',
  templateUrl: './ticket-detail.component.html',
  styleUrls: ['./ticket-detail.component.css']
})
export class TicketDetailComponent implements OnInit {
  ticket: Ticket | null = null;
  priorities: TicketPriority[] = [];
  states: TicketState[] = [];
  types: TicketType[] = [];
  queues: Queue[] = [];

  constructor(
    public dialogRef: MatDialogRef<TicketDetailComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { ticket: Ticket },
    private ticketService: TicketService,
    private priorityService: TicketPriorityService,
    private stateService: TicketStateService,
    private typeService: TicketTypeService,
    private queueService: QueueService
  ) {
    this.ticket = data.ticket;
  }

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    // Load reference data
    this.priorityService.getPriorities().subscribe(data => this.priorities = data);
    this.stateService.getStates().subscribe(data => this.states = data);
    this.typeService.getTypes().subscribe(data => this.types = data);
    this.queueService.getQueues().subscribe(data => this.queues = data);
  }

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

  formatDate(dateString: string | undefined): string {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  goBack(): void {
    this.dialogRef.close();
  }
}
