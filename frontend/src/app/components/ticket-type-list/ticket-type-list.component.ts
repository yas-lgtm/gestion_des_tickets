import { Component, OnInit } from '@angular/core';
import { TicketTypeService } from '../../services/ticket-type.service';
import { TicketType } from '../../models/ticket-type.model';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TicketTypeDetailComponent } from './ticket-type-detail.component';

@Component({
  selector: 'app-ticket-type-list',
  templateUrl: './ticket-type-list.component.html',
  styleUrls: ['./ticket-type-list.component.css']
})
export class TicketTypeListComponent implements OnInit {
  types: TicketType[] = [];
  filteredTypes: TicketType[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;
  Math = Math;

  constructor(
    private typeService: TicketTypeService,
    private router: Router,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.loadTypes();
  }

  loadTypes() {
    this.typeService.getTypes().subscribe(data => {
      this.types = data;
      this.applyFilters();
    });
  }

  applyFilters() {
    this.filteredTypes = this.types.filter(type => {
      if (this.searchTerm) {
        const search = this.searchTerm.toLowerCase();
        return type.name.toLowerCase().includes(search) || type.id.toString().includes(search);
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
    this.totalPages = Math.ceil(this.filteredTypes.length / this.pageSize);
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages || 1;
    }
  }

  getPaginatedTypes(): TicketType[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    return this.filteredTypes.slice(startIndex, endIndex);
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
    return Math.min(this.currentPage * this.pageSize, this.filteredTypes.length);
  }

  viewType(type: TicketType) {
    const dialogRef = this.dialog.open(TicketTypeDetailComponent, {
      width: '600px',
      maxHeight: '90vh',
      data: { type: type },
      panelClass: 'type-detail-dialog'
    });
  }
} 