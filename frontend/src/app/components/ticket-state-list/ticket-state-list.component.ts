import { Component, OnInit } from '@angular/core';
import { TicketStateService } from '../../services/ticket-state.service';
import { TicketState } from '../../models/ticket-state.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ticket-state-list',
  templateUrl: './ticket-state-list.component.html',
  styleUrls: ['./ticket-state-list.component.css']
})
export class TicketStateListComponent implements OnInit {
  states: TicketState[] = [];
  filteredStates: TicketState[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;
  Math = Math;

  constructor(private stateService: TicketStateService, private router: Router) {}

  ngOnInit() {
    this.loadStates();
  }

  loadStates() {
    this.stateService.getStates().subscribe(data => {
      this.states = data;
      this.applyFilters();
    });
  }

  applyFilters() {
    this.filteredStates = this.states.filter(state => {
      if (this.searchTerm) {
        const search = this.searchTerm.toLowerCase();
        return state.name.toLowerCase().includes(search) || 
               state.id.toString().includes(search) ||
               (state.comments && state.comments.toLowerCase().includes(search));
      }
      return true;
    });
    this.currentPage = 1;
    this.calculatePagination();
  }

  clearFilters() {
    this.searchTerm = '';
    this.applyFilters();
  }

  calculatePagination() {
    this.totalPages = Math.ceil(this.filteredStates.length / this.pageSize);
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages || 1;
    }
  }

  getPaginatedStates(): TicketState[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    return this.filteredStates.slice(startIndex, endIndex);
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

  createState() {
    this.router.navigate(['/ticket_state/new']);
  }

  editState(state: TicketState) {
    this.router.navigate(['/ticket_state', state.id, 'edit']);
  }

  deleteState(state: TicketState) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'état #${state.id} ?`)) {
      this.stateService.deleteState(state.id).subscribe(() => {
        this.loadStates();
      });
    }
  }
} 