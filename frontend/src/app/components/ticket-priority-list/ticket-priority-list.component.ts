import { Component, OnInit } from '@angular/core';
import { TicketPriorityService } from '../../services/ticket-priority.service';
import { TicketPriority } from '../../models/ticket-priority.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ticket-priority-list',
  templateUrl: './ticket-priority-list.component.html',
  styleUrls: ['./ticket-priority-list.component.css']
})
export class TicketPriorityListComponent implements OnInit {
  priorities: TicketPriority[] = [];
  filteredPriorities: TicketPriority[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;
  Math = Math;

  constructor(private priorityService: TicketPriorityService, private router: Router) {}

  ngOnInit() {
    this.loadPriorities();
  }

  loadPriorities() {
    this.priorityService.getPriorities().subscribe(data => {
      this.priorities = data;
      this.applyFilters();
    });
  }

  applyFilters() {
    this.filteredPriorities = this.priorities.filter(priority => {
      if (this.searchTerm) {
        const search = this.searchTerm.toLowerCase();
        return priority.name.toLowerCase().includes(search) || priority.id.toString().includes(search);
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
    this.totalPages = Math.ceil(this.filteredPriorities.length / this.pageSize);
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages || 1;
    }
  }

  getPaginatedPriorities(): TicketPriority[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    return this.filteredPriorities.slice(startIndex, endIndex);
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

  // Uncomment and implement if edit/delete allowed in your backend
  // editPriority(priority: TicketPriority) {
  //   this.router.navigate(['/ticket_priority', priority.id, 'edit']);
  // }

  // deletePriority(priority: TicketPriority) {
  //   if (confirm(`Êtes-vous sûr de vouloir supprimer la priorité #${priority.id} ?`)) {
  //     this.priorityService.deletePriority(priority.id).subscribe(() => {
  //       this.loadPriorities();
  //     });
  //   }
  // }
}
