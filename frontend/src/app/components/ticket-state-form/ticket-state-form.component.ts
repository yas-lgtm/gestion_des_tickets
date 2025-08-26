import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketStateService } from '../../services/ticket-state.service';
import { TicketState } from '../../models/ticket-state.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-ticket-state-form',
  templateUrl: './ticket-state-form.component.html',
  styleUrls: ['./ticket-state-form.component.css']
})
export class TicketStateFormComponent implements OnInit {
  stateForm: FormGroup;
  isEditMode = false;
  stateId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private stateService: TicketStateService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.stateForm = this.fb.group({
      name: ['', Validators.required],
      comments: ['']
    });
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.stateId = +id;
        this.stateService.getStateDetail(this.stateId).subscribe(state => {
          this.stateForm.patchValue({ 
            name: state.name,
            comments: state.comments || ''
          });
        });
      }
    });
  }

  onSubmit() {
    if (this.stateForm.invalid) return;
    const stateData = this.stateForm.value;
    if (this.isEditMode && this.stateId) {
      this.stateService.updateState(this.stateId, stateData).subscribe({
        next: () => {
          this.router.navigate(['/ticket_state']);
        },
        error: (error) => {
          console.error('Erreur lors de la mise à jour de l\'état', error);
        }
      });
    } else {
      this.stateService.createState(stateData).subscribe({
        next: () => {
          this.router.navigate(['/ticket_state']);
        },
        error: (error) => {
          console.error('Erreur lors de la création de l\'état', error);
        }
      });
    }
  }

  cancel() {
    this.router.navigate(['/ticket_state']);
  }
} 