import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketHistoryService } from '../../services/ticket-history.service';
import { TicketHistory } from '../../models/ticket-history.model';

@Component({
  selector: 'app-ticket-history-detail',
  templateUrl: './ticket-history-detail.component.html',
  styleUrls: ['./ticket-history-detail.component.css']
})
export class TicketHistoryDetailComponent implements OnInit {
  history: TicketHistory | null = null;
  isLoading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private historyService: TicketHistoryService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadHistory(id);
    } else {
      this.error = 'Aucun ID d\'historique fourni';
      this.isLoading = false;
    }
  }

  private loadHistory(id: string): void {
    this.historyService.getTicketHistoryById(id).subscribe({
      next: (data) => {
        this.history = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement de l\'historique:', err);
        this.error = 'Impossible de charger les détails de l\'historique';
        this.isLoading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/ticket-histories']);
  }
}
