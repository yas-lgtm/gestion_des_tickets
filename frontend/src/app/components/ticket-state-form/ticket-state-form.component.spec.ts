import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketStateFormComponent } from './ticket-state-form.component';
import { TicketStateService } from '../../services/ticket-state.service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

describe('TicketStateFormComponent', () => {
  let component: TicketStateFormComponent;
  let fixture: ComponentFixture<TicketStateFormComponent>;
  let stateServiceSpy: jasmine.SpyObj<TicketStateService>;

  beforeEach(async () => {
    stateServiceSpy = jasmine.createSpyObj('TicketStateService', ['getStateDetail', 'createState', 'updateState']);
    await TestBed.configureTestingModule({
      declarations: [ TicketStateFormComponent ],
      imports: [ ReactiveFormsModule, RouterTestingModule ],
      providers: [ { provide: TicketStateService, useValue: stateServiceSpy } ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(TicketStateFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
}); 