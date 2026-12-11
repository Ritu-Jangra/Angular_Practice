import { Component, inject, Signal, signal, WritableSignal } from '@angular/core';
import { IEmployee } from '../Interfaces/IEmployee';
import { EmployeeService } from '../Services/employee-service';

@Component({
  imports: [],
  selector: 'employee-details',
  styleUrl: './employee-details.css',
  templateUrl: './employee-details.html',
})
export class EmployeeDetails {

  // employee:WritableSignal<IEmployee> = signal({} as IEmployee);
  
  //Writeable Signal
  //employeeName:WritableSignal<string> = signal('John Doe');

  //Readable Signal
  //employeeAge:Signal<number> = signal(30);

  // changeName() {
  //   //with set method we can change the value of signal
  //   //this.employeeName.set('Jane Smith');

  //   //with you can also change the value of signal by calling it as a function and passing the new value
  //   this.employee.update((emp) => ({ ...emp, name: 'Jane Smith' }));
  // }

  // resetName() {
  //   this.employee.update((emp) => ({ ...emp, name: 'John Doe' }));
  // }

  // GetDetails() {
  //   this.employee.set({
  //     name: 'John Doe',
  //     email: 'john.doe@example.com',
  //     designation: 'Software Engineer',
  //     salary: 50000
  //   });
  // }

  // Reset() {
  //   this.employee.set({} as IEmployee);
  // }

  empService=inject(EmployeeService);

  addEmp=()=>{
    let emp={
      name:"Omkar Mindhe",
      email:"omkarmi@cybage.com",
      designation:"Manager",
      salary:250000
    }
 
    this.empService.insertEmployee(emp);
  }
}
