import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TicketPriority } from '../../models/ticket-priority.model';

@Component({
  selector: 'app-ticket-priority-detail',
  templateUrl: './ticket-priority-detail.component.html',
  styleUrls: ['./ticket-priority-detail.component.css']
})
export class TicketPriorityDetailComponent {
  constructor(
    public dialogRef: MatDialogRef<TicketPriorityDetailComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { priority: TicketPriority }
  ) {}

  formatDate(date: string | null): string {
    if (!date) return 'N/A';
    try {
      const parsedDate = new Date(date);
      if (isNaN(parsedDate.getTime())) return 'N/A';
      return new Date(date).toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'N/A';
    }
  }

  getPriorityClass(): string {
    if (!this.data.priority) return 'medium';

    switch (this.data.priority.name.toLowerCase()) {
      case 'haute':
      case 'high':
        return 'high';
      case 'moyenne':
      case 'medium':
        return 'medium';
      case 'basse':
      case 'low':
        return 'low';
      default:
        return 'medium';
    }
  }

  close(): void {
    this.dialogRef.close();
  }
}
