import { Component, inject, signal, WritableSignal } from '@angular/core';
import { IClient } from '../Interfaces/IClient';
import { ClientService } from '../Services/client-service';

@Component({
  imports: [],
  selector: 'client-management',
  styleUrl: './client-management.css',
  templateUrl: './client-management.html',
})
export class ClientManagement {

  // client: WritableSignal<IClient> = signal({} as IClient);
  
  // setClientDetails() {
  //   this.client.set({
  //     ClientID: 101,
  //     ClientName: 'ABC Technologies',
  //     Email: 'contact@abc.com',
  //     CompanyName: 'ABC Technologies Pvt. Ltd.',
  //     ProjectName: 'Employee Management System',
  //     Budget: 500000
  //   });
  // }

  // updateClientContact() {
  //   this.client.update((client) => ({
  //     ...client,
  //     ClientName: 'XYZ Solutions',
  //     Email: 'info@xyz.com'
  //   }));
  // }

  // Reset() {
  //   this.client.set({} as IClient);
  // }

  clientService = inject(ClientService);
}
