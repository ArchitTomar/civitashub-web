import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AddProjectComponent } from './add-project/add-project.component';
import { AddClientComponent } from './add-client/add-client.component';
import { ViewContactsComponent } from './view-contacts/view-contacts.component';
import { ViewSubscribersComponent } from './view-subscribers/view-subscribers.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AdminDashboardComponent,
    AddProjectComponent,
    AddClientComponent,
    ViewContactsComponent,
    ViewSubscribersComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
     ReactiveFormsModule,
  ]
})
export class AdminModule { }
