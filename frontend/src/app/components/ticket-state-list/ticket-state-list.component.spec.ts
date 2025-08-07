import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketStateListComponent } from './ticket-state-list.component';
import { TicketStateService } from '../../services/ticket-state.service';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

describe('TicketStateListComponent', () => {
  let component: TicketStateListComponent;
  let fixture: ComponentFixture<TicketStateListComponent>;
  let stateServiceSpy: jasmine.SpyObj<TicketStateService>;

  beforeEach(async () => {
    stateServiceSpy = jasmine.createSpyObj('TicketStateService', ['getStates', 'deleteState']);
    await TestBed.configureTestingModule({
      declarations: [ TicketStateListComponent ],
      imports: [ RouterTestingModule ],
      providers: [ { provide: TicketStateService, useValue: stateServiceSpy } ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(TicketStateListComponent);
    component = fixture.componentInstance;
    stateServiceSpy.getStates.and.returnValue(of([]));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
}); 