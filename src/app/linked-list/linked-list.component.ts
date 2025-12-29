import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Node {
  value: number;
}

@Component({
  selector: 'app-linked-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './linked-list.component.html',
  styleUrls: ['./linked-list.component.css']
})
export class LinkedListComponent {

  list: Node[] = [];
  value?: number;
  position?: number;

  insertBeginning() {
    if (this.value != null) {
      this.list.unshift({ value: this.value });
      this.reset();
    }
  }

  insertEnd() {
    if (this.value != null) {
      this.list.push({ value: this.value });
      this.reset();
    }
  }

  insertAtPosition() {
    if (
      this.value != null &&
      this.position != null &&
      this.position >= 0 &&
      this.position <= this.list.length
    ) {
      this.list.splice(this.position, 0, { value: this.value });
      this.reset();
    }
  }

  deleteBeginning() {
    this.list.shift();
  }

  deleteEnd() {
    this.list.pop();
  }

  deleteAtPosition() {
    if (
      this.position != null &&
      this.position >= 0 &&
      this.position < this.list.length
    ) {
      this.list.splice(this.position, 1);
      this.position = undefined;
    }
  }

  reset() {
    this.value = undefined;
    this.position = undefined;
  }
}
