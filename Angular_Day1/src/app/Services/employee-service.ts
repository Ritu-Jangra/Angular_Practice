import { Service, signal, WritableSignal } from '@angular/core';
import { IEmployee } from '../Interfaces/IEmployee';

@Service()
export class EmployeeService {
    //Store multiple Employees(Array of Employee) into signal
    //Writable Signal
    private _employees: WritableSignal<IEmployee[]> = signal([
        {
            name: "Niteen Ghodke",
            email: "niteeng@cybage.com",
            designation: "Sr. Technical Trainer",
            salary: 340000
        },
        {
            name: "Sonali Maind",
            email: "sonalimi@cybage.com",
            designation: "Sr. Technical Trainer",
            salary: 540000
        }
    ])

    //Read only signal
    public employees = this._employees.asReadonly();

    insertEmployee=(emp:IEmployee)=>{
        this._employees.update((old_employees)=>[...old_employees,emp])
    }
}
