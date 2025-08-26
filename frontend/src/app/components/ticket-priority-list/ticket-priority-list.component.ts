import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TicketPriorityService } from '../../services/ticket-priority.service';
import { TicketPriority } from '../../models/ticket-priority.model';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TicketPriorityDetailComponent } from './ticket-priority-detail.component';

@Component({
  selector: 'app-ticket-priority-list',
  templateUrl: './ticket-priority-list.component.html',
  styleUrls: ['./ticket-priority-list.component.css'],
  providers: [DatePipe]
})
export class TicketPriorityListComponent implements OnInit {
  priorities: TicketPriority[] = [];
  filteredPriorities: TicketPriority[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;
  Math = Math;

  constructor(
    private priorityService: TicketPriorityService, 
    private router: Router,
    private datePipe: DatePipe,
    private dialog: MatDialog
  ) {}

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
    var res = this.filteredPriorities.slice(startIndex, endIndex);
    console.log('Paginated priorities:', res);
    return res;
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

  formatDate(date: string | null): string {
    if (!date) return 'N/A';
    try {
      const parsedDate = new Date(date);
      if (isNaN(parsedDate.getTime())) return 'N/A';
      return this.datePipe.transform(parsedDate, 'dd/MM/yyyy HH:mm', 'UTC+1') || 'N/A';
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'N/A';
    }
  }

  // Uncomment and implement if edit/delete allowed in your backend
  viewPriority(priority: TicketPriority) {
    const dialogRef = this.dialog.open(TicketPriorityDetailComponent, {
      width: '600px',
      maxHeight: '90vh',
      data: { priority: priority },
      panelClass: 'priority-detail-dialog'
    });
  }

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
