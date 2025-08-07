import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketPriorityService } from '../../services/ticket-priority.service';
import { TicketPriority } from '../../models/ticket-priority.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-ticket-priority-form',
  templateUrl: './ticket-priority-form.component.html',
  styleUrls: ['./ticket-priority-form.component.css']
})
export class TicketPriorityFormComponent implements OnInit {
  priorityForm: FormGroup;
  isEditMode = false;
  priorityId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private priorityService: TicketPriorityService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.priorityForm = this.fb.group({
      name: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.priorityId = +id;
        this.priorityService.getPriorityDetail(this.priorityId).subscribe(priority => {
          this.priorityForm.patchValue({ name: priority.name });
        });
      }
    });
  }

  onSubmit() {
    if (this.priorityForm.invalid) return;
    const priorityData = this.priorityForm.value;
    if (this.isEditMode && this.priorityId) {
      this.priorityService.updatePriority(this.priorityId, priorityData).subscribe(() => {
        this.router.navigate(['/ticket_priority']);
      });
    } else {
      this.priorityService.createPriority(priorityData).subscribe(() => {
        this.router.navigate(['/ticket_priority']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/ticket_priority']);
  }
}
