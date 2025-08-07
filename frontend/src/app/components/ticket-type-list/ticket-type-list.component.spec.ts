import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketTypeListComponent } from './ticket-type-list.component';
import { TicketTypeService } from '../../services/ticket-type.service';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

describe('TicketTypeListComponent', () => {
  let component: TicketTypeListComponent;
  let fixture: ComponentFixture<TicketTypeListComponent>;
  let typeServiceSpy: jasmine.SpyObj<TicketTypeService>;

  beforeEach(async () => {
    typeServiceSpy = jasmine.createSpyObj('TicketTypeService', ['getTypes', 'deleteType']);
    await TestBed.configureTestingModule({
      declarations: [ TicketTypeListComponent ],
      imports: [ RouterTestingModule ],
      providers: [ { provide: TicketTypeService, useValue: typeServiceSpy } ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(TicketTypeListComponent);
    component = fixture.componentInstance;
    typeServiceSpy.getTypes.and.returnValue(of([]));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
}); 