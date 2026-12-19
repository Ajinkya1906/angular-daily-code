import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Child1 } from '../child1/child1';
import { Child2 } from '../child2/child2';

@Component({
  selector: 'app-parent',
  imports: [FormsModule,Child1,Child2],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
   // Parent's own data
  parentData: number = 12;

  // Data received from Child 2
  fromC2: number = 0;

  // Receive data from Child 2
  getDataFromChild2(value: number): void {
    this.fromC2 = value;
    console.log('Data from Child 2:', value);
  }

}
