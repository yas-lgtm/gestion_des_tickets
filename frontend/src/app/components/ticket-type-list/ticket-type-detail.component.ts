import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TicketType } from '../../models/ticket-type.model';

@Component({
  selector: 'app-ticket-type-detail',
  templateUrl: './ticket-type-detail.component.html',
  styleUrls: ['./ticket-type-detail.component.css']
})
export class TicketTypeDetailComponent {
  constructor(
    public dialogRef: MatDialogRef<TicketTypeDetailComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { type: TicketType }
  ) {}

  close(): void {
    this.dialogRef.close();
  }
}
