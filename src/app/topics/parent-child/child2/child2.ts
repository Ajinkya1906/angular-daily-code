import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child2',
  imports: [FormsModule],
  templateUrl: './child2.html',
  styleUrl: './child2.css',
})
export class Child2 {
  c2: number = 0;

  @Output() event = new EventEmitter<number>();

  // Send data to Parent
  sendData(): void {
    this.event.emit(this.c2);
  }

}
