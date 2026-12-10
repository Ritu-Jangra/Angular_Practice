import { Component, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  imports: [],
  selector: 'employee-details',
  styleUrl: './employee-details.css',
  templateUrl: './employee-details.html',
})
export class EmployeeDetails {

  //Writeable Signal
  employeeName:WritableSignal<string> = signal('John Doe');

  //Readable Signal
  employeeAge:Signal<number> = signal(30);

  changeName() {
    //with set method we can change the value of signal
    //this.employeeName.set('Jane Smith');

    //with you can also change the value of signal by calling it as a function and passing the new value
    this.employeeName.update((name) => 'Jane Smith');  
  }

  resetName() {
    this.employeeName.set('John Doe');
  }
}
