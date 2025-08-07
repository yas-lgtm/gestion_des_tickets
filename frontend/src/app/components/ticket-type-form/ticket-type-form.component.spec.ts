import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketTypeFormComponent } from './ticket-type-form.component';
import { TicketTypeService } from '../../services/ticket-type.service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

describe('TicketTypeFormComponent', () => {
  let component: TicketTypeFormComponent;
  let fixture: ComponentFixture<TicketTypeFormComponent>;
  let typeServiceSpy: jasmine.SpyObj<TicketTypeService>;

  beforeEach(async () => {
    typeServiceSpy = jasmine.createSpyObj('TicketTypeService', ['getTypeDetail', 'createType', 'updateType']);
    await TestBed.configureTestingModule({
      declarations: [ TicketTypeFormComponent ],
      imports: [ ReactiveFormsModule, RouterTestingModule ],
      providers: [ { provide: TicketTypeService, useValue: typeServiceSpy } ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(TicketTypeFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
}); 