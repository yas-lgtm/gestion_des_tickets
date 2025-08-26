import { Component, OnInit } from '@angular/core';
import { TicketHistoryService } from '../../services/ticket-history.service';
import { TicketHistory } from '../../models/ticket-history.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ticket-history-list',
  templateUrl: './ticket-history-list.component.html',
  styleUrls: ['./ticket-history-list.component.css']
})
export class TicketHistoryListComponent implements OnInit {
  histories: TicketHistory[] = [];
  filteredHistories: TicketHistory[] = [];
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;
  searchTerm: string = '';
  isLoading: boolean = false;
  errorMessage: string | null = null;

  constructor(
    private historyService: TicketHistoryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadHistories();
  }

  loadHistories(): void {
    this.isLoading = true;
    this.errorMessage = null;

    this.historyService.getTicketHistories({ page: 0, size: 1000 }).subscribe({
      next: (response) => {
        this.histories = Array.isArray(response) ? response : response.content;
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load ticket histories. Please try again later.';
        this.isLoading = false;
        console.error('Error loading histories:', error);
      }
    });
  }

  applyFilters(): void {
    if (!this.searchTerm.trim()) {
      this.filteredHistories = [...this.histories];
    } else {
      const search = this.searchTerm.toLowerCase().trim();
      this.filteredHistories = this.histories.filter(h => 
        (h.name?.toLowerCase().includes(search)) ||
        (h.id?.toString().includes(search)) ||
        (h.ticketId?.toString().includes(search))
      );
    }
    this.currentPage = 1;
    this.calculatePagination();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.applyFilters();
  }

  calculatePagination() {
    this.totalPages = Math.ceil(this.filteredHistories.length / this.pageSize);
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages || 1;
    }
  }

  getPaginatedHistories(): TicketHistory[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.filteredHistories.slice(startIndex, startIndex + this.pageSize);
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

  viewHistory(history: TicketHistory): void {
    // Naviguer vers la page de détail de l'historique
    this.router.navigate(['/ticket-history', history.id]);
  }

  deleteHistory(history: TicketHistory): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'historique #${history.id} ?`)) {
      this.historyService.deleteTicketHistory(history.id).subscribe({
        next: () => {
          this.loadHistories();
        },
        error: (error) => {
          console.error('Error deleting history:', error);
          alert('Failed to delete ticket history');
        }
      });
    }
  }
}