import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TicketState } from '../../models/ticket-state.model';

@Component({
  selector: 'app-ticket-state-detail',
  templateUrl: './ticket-state-detail.component.html',
  styleUrls: ['./ticket-state-detail.component.css']
})
export class TicketStateDetailComponent {
  constructor(
    public dialogRef: MatDialogRef<TicketStateDetailComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { state: TicketState }
  ) {}

  getStatusClass(): string {
    if (!this.data.state) return 'pending';

    switch (this.data.state.name.toLowerCase()) {
      case 'nouveau':
      case 'new':
        return 'pending';
      case 'en cours':
      case 'in progress':
        return 'in-progress';
      case 'résolu':
      case 'resolved':
        return 'resolved';
      case 'fermé':
      case 'closed':
        return 'closed';
      default:
        return 'pending';
    }
  }

  getStatusName(): string {
    if (!this.data.state) return 'Non défini';

    switch (this.data.state.name.toLowerCase()) {
      case 'nouveau':
      case 'new':
        return 'Nouveau';
      case 'en cours':
      case 'in progress':
        return 'En cours';
      case 'résolu':
      case 'resolved':
        return 'Résolu';
      case 'fermé':
      case 'closed':
        return 'Fermé';
      default:
        return this.data.state.name;
    }
  }

  close(): void {
    this.dialogRef.close();
  }
}
