import { Component, OnInit } from '@angular/core';
import { Service } from '../../models/service.model';
import { ServiceService } from '../../services/service.service';

@Component({
  selector: 'app-service-list',
  templateUrl: './service-list.component.html',
  styleUrls: ['./service-list.component.css']
})
export class ServiceListComponent implements OnInit {
  services: Service[] = [];
  filteredServices: Service[] = [];
  loading = false;
  error = '';
  search = '';

  // Pagination
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;

  constructor(private serviceService: ServiceService) {}

  ngOnInit() {
    this.loadServices();
  }

  loadServices() {
    this.loading = true;
    this.serviceService.getServices(this.currentPage - 1, this.pageSize).subscribe({
      next: (data) => {
        this.services = data.content || data;
        this.filteredServices = this.services;
        this.totalPages = data.totalPages || 1;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des services.';
        this.loading = false;
      }
    });
  }

  filterServices() {
    const search = this.search.trim().toLowerCase();
    this.filteredServices = this.services.filter(s =>
      s.name.toLowerCase().includes(search) ||
      (s.comments && s.comments.toLowerCase().includes(search))
    );
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadServices();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadServices();
    }
  }

  getLastItemIndex(): number {
    return Math.min(this.currentPage * this.pageSize, this.filteredServices.length);
  }

  viewService(service: Service) {
    console.log('Viewing service:', service);
    // Navigation can be added here when detail view is implemented
  }
}
