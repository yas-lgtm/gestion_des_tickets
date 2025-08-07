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
  Math = Math;

  constructor(private historyService: TicketHistoryService, private router: Router) {}

  ngOnInit() {
    this.loadHistories();
  }

  loadHistories() {
    this.historyService.getTicketHistories({ page: 0, size: 1000 }).subscribe(data => {
      this.histories = data.content || data;
      this.applyFilters();
    });
  }

  applyFilters() {
    this.filteredHistories = this.histories.filter(h => {
      if (this.searchTerm) {
        const search = this.searchTerm.toLowerCase();
        return (
          h.name.toLowerCase().includes(search) ||
          h.id.toString().includes(search) ||
          h.ticket_id.toString().includes(search)
        );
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
    this.totalPages = Math.ceil(this.filteredHistories.length / this.pageSize);
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages || 1;
    }
  }

  getPaginatedHistories(): TicketHistory[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    return this.filteredHistories.slice(startIndex, endIndex);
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

  viewHistory(history: TicketHistory) {
    this.router.navigate(['/ticket_history', history.id]);
  }

  editHistory(history: TicketHistory) {
    this.router.navigate(['/ticket_history', history.id, 'edit']);
  }

  deleteHistory(history: TicketHistory) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'historique #${history.id} ?`)) {
      this.historyService.deleteTicketHistory(history.id).subscribe(() => {
        this.loadHistories();
      });
    }
  }
}
