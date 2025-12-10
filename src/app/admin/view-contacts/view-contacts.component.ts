import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-view-contacts',
  templateUrl: './view-contacts.component.html'
})
export class ViewContactsComponent implements OnInit {

  contacts: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getContacts().subscribe((res: any[]) => {
      this.contacts = res;
    });
  }
}
