import { Component, OnInit } from '@angular/core';
import { Pipe, PipeTransform } from '@angular/core';
import { TicketService } from '../../services/ticket.service';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Pipe({ name: 'truncate' })
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 100, completeWords = false, ellipsis = '...'): string {
    if (!value) return '';
    if (value.length <= limit) return value;

    if (completeWords) {
      limit = value.substr(0, limit).lastIndexOf(' ');
      if (limit <= 0) return value;
    }

    return `${value.substr(0, limit)}${ellipsis}`;
  }
}

@Component({
  selector: 'app-article-list',
  templateUrl: './article-list.component.html',
  styleUrls: ['./article-list.component.css']
})
export class ArticleListComponent implements OnInit {
  // Configuration
  pageSize = 10;
  currentPage = 1;

  // Data
  tickets: any[] = [];
  filteredTickets: any[] = [];
  currentTicket: any = {};
  editingTicket = false;
  showForm = false;

  // Filters
  searchTerm = '';
  ticketIdFilter: number | null = null;
  dateFilter: string | null = null;

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  // Data methods
  loadTickets(): void {
    this.ticketService.getTickets({ page: 0, size: 1000 }).subscribe({
      next: (res) => {
        this.tickets = res.content || res;
        this.applyTicketFilters();
      },
      error: (error) => {
        console.error('Erreur lors du chargement des tickets', error);
      }
    });
  }

  applyTicketFilters(): void {
    this.filteredTickets = this.tickets.filter(ticket => {
      const matchesSearch = !this.searchTerm ||
        ticket.title?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        ticket.tn?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        ticket.id.toString().includes(this.searchTerm);

      const matchesTicketId = !this.ticketIdFilter || ticket.id === this.ticketIdFilter;

      const matchesDate = !this.dateFilter ||
        new Date(ticket.create_time).toISOString().split('T')[0] === this.dateFilter;

      return matchesSearch && matchesTicketId && matchesDate;
    });

    this.currentPage = 1;
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.ticketIdFilter = null;
    this.dateFilter = null;
    this.applyTicketFilters();
  }

  // Article CRUD operations
  toggleArticleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.cancelEdit();
    }
  }

  createEmptyArticle(): any {
    return {
      ticket_id: null,
      a_subject: '',
      a_body: '',
      article_type_id: 1,
      article_sender_type_id: 1,
      valid_id: 1
    };
  }

  editArticle(article: any): void {
    this.currentTicket = { ...article };
    this.editingTicket = true;
    this.showForm = true;
  }

  cancelEdit(): void {
    this.currentTicket = this.createEmptyArticle();
    this.editingTicket = false;
  }

  async saveArticle(): Promise<void> {
    try {
      if (this.editingTicket) {
        this.ticketService.updateTicket(this.currentTicket.id, this.currentTicket).subscribe({
          next: () => {
            this.loadTickets();
            this.cancelEdit();
            this.showForm = false;
          },
          error: (err) => console.error('Erreur lors de la mise à jour', err)
        });
      } else {
        this.ticketService.createTicket(this.currentTicket).subscribe({
          next: () => {
            this.loadTickets();
            this.cancelEdit();
            this.showForm = false;
          },
          error: (err) => console.error('Erreur lors de la création', err)
        });
      }
    } catch (error) {
      console.error('Error saving article', error);
    }
  }

  async deleteArticle(article: any): Promise<void> {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) {
      try {
        this.ticketService.deleteTicket(article.id).subscribe({
          next: () => this.loadTickets(),
          error: (err) => console.error('Erreur lors de la suppression', err)
        });
      } catch (error) {
        console.error('Error deleting article', error);
      }
    }
  }

  // Pagination
  get totalPages(): number {
    return Math.ceil(this.filteredTickets.length / this.pageSize);
  }

  get hasFilters(): boolean {
    return !!this.searchTerm || !!this.ticketIdFilter || !!this.dateFilter;
  }

  getPaginatedTickets(): any[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredTickets.slice(start, start + this.pageSize);
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  editTicket(ticket: any): void {
    this.currentTicket = { ...ticket };
    this.editingTicket = true;
    this.showForm = true;
  }

  deleteTicket(ticket: any): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce ticket ?')) {
      this.ticketService.deleteTicket(ticket.id).subscribe({
        next: () => this.loadTickets(),
        error: (err) => console.error('Erreur lors de la suppression', err)
      });
    }
  }
}