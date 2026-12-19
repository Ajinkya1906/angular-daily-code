import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import {FormsModule, NgForm} from '@angular/forms';


@Component({
  selector: 'app-template-driven-form1',
  imports: [FormsModule,JsonPipe],
  templateUrl: './template-driven-form1.html',
  styleUrl: './template-driven-form1.css',
})
export class TemplateDrivenForm1 {
   cities: string[] = ['Pune','Mumbai','Nagpur','Yavatmal','Nashik'];
  disabled: boolean = true;

   onSubmit(form:NgForm){
     if(form.valid){
     console.log("Form is Valid:",form.value);
       console.log("Form is Valid:",form);
     }else{
      console.log("Form is invalid");
     }      
   }
}
