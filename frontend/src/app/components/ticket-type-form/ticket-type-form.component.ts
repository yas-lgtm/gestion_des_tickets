import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketTypeService } from '../../services/ticket-type.service';
import { TicketType } from '../../models/ticket-type.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-ticket-type-form',
  templateUrl: './ticket-type-form.component.html',
  styleUrls: ['./ticket-type-form.component.css']
})
export class TicketTypeFormComponent implements OnInit {
  typeForm: FormGroup;
  isEditMode = false;
  typeId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private typeService: TicketTypeService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.typeForm = this.fb.group({
      name: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.typeId = +id;
        this.typeService.getTypeDetail(this.typeId).subscribe(type => {
          this.typeForm.patchValue({ name: type.name });
        });
      }
    });
  }

  onSubmit() {
    if (this.typeForm.invalid) return;
    const typeData = this.typeForm.value;
    if (this.isEditMode && this.typeId) {
      this.typeService.updateType(this.typeId, typeData).subscribe(() => {
        this.router.navigate(['/ticket_type']);
      });
    } else {
      this.typeService.createType(typeData).subscribe(() => {
        this.router.navigate(['/ticket_type']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/ticket_type']);
  }
} 