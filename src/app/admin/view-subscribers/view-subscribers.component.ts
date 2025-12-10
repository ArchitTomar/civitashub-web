import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-view-subscribers',
  templateUrl: './view-subscribers.component.html'
})
export class ViewSubscribersComponent implements OnInit {

  subscribers: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getSubscribers().subscribe((res: any[]) => {
      this.subscribers = res;
    });
  }
}
