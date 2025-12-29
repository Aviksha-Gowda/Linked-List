import { Component } from '@angular/core';
import { LinkedListComponent } from './linked-list/linked-list.component'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LinkedListComponent],
  template: `<app-linked-list />`
})
export class AppComponent {}
