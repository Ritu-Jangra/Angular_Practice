import { Service, signal, WritableSignal } from '@angular/core';
import { IClient } from '../Interfaces/IClient';

@Service()
export class ClientService {
    private _clients: WritableSignal<IClient[]> = signal([
        {
            ClientID: 101,
            ClientName: 'ABC Technologies',
            Email: 'abc@cybage.com',
            CompanyName: 'ABC Technologies Pvt. Ltd.',
            ProjectName: 'Employee Management System',
            Budget: 500000
        },
        {
            ClientID: 102,
            ClientName: 'XYZ Solutions',
            Email: 'xyz@solutions.com',
            CompanyName: 'XYZ Solutions Pvt. Ltd.',
            ProjectName: 'Client Portal Development',
            Budget: 750000
        }
    ]);

    public clients = this._clients.asReadonly();
}
