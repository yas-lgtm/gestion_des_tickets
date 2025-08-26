import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TicketStateService } from '../../services/ticket-state.service';
import { TicketState } from '../../models/ticket-state.model';
import { TicketStateDetailComponent } from './ticket-state-detail.component';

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

  constructor(
    private stateService: TicketStateService, 
    private router: Router,
    private dialog: MatDialog
  ) {}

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

  getLastItemIndex(): number {
    return Math.min(this.currentPage * this.pageSize, this.filteredStates.length);
  }

  viewState(state: TicketState) {
    const dialogRef = this.dialog.open(TicketStateDetailComponent, {
      width: '600px',
      maxHeight: '90vh',
      data: { state: state },
      panelClass: 'state-detail-dialog'
    });
  }

  addState() {
    console.log('Bouton Ajouter cliqué');
    this.router.navigate(['/ticket_state/new']).then(success => {
      console.log('Navigation vers /ticket_state/new', success ? 'réussie' : 'échouée');
    }).catch(error => {
      console.error('Erreur lors de la navigation:', error);
    });
  }

  editState(state: TicketState) {
    console.log('Bouton Modifier cliqué pour l\'état:', state);
    this.router.navigate(['/ticket_state', state.id, 'edit']).then(success => {
      console.log(`Navigation vers /ticket_state/${state.id}/edit`, success ? 'réussie' : 'échouée');
    }).catch(error => {
      console.error('Erreur lors de la navigation:', error);
    });
  }

  deleteState(state: TicketState) {
    console.log('Bouton Supprimer cliqué pour l\'état:', state);
    if (confirm('Êtes-vous sûr de vouloir supprimer cet état ?')) {
      console.log('Suppression de l\'état avec ID:', state.id);
      this.stateService.deleteState(state.id).subscribe({
        next: () => {
          console.log('État supprimé avec succès');
          this.loadStates();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression de l\'état', error);
        }
      });
    }
  }
}