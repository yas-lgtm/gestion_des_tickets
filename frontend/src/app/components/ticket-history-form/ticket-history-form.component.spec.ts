import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketHistoryFormComponent } from './ticket-history-form.component';

describe('TicketHistoryFormComponent', () => {
  let component: TicketHistoryFormComponent;
  let fixture: ComponentFixture<TicketHistoryFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TicketHistoryFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketHistoryFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
