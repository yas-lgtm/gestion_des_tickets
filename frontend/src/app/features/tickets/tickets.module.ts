import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { TicketStateListComponent } from '../../components/ticket-state-list/ticket-state-list.component';
import { TicketStateDetailComponent } from '../../components/ticket-state-list/ticket-state-detail.component';

@NgModule({
  declarations: [
    TicketStateListComponent,
    TicketStateDetailComponent
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MatIconModule
  ],
  exports: [
    TicketStateListComponent,
    TicketStateDetailComponent
  ]
})
export class TicketsModule { }
