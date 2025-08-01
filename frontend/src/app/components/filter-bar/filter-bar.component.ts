import { Component, Output, EventEmitter } from '@angular/core';

@Component({
    selector: 'app-filter-bar',
    templateUrl: './filter-bar.component.html'
})
export class FilterBarComponent {
    state?: string;
    priority?: string;
    queue?: string;
    fromDate?: string;
    toDate?: string;

    @Output() filterChange = new EventEmitter<any>();

    applyFilter() {
        this.filterChange.emit({
            state: this.state,
            priority: this.priority,
            queue: this.queue,
            fromDate: this.fromDate,
            toDate: this.toDate
        });
    }
}
