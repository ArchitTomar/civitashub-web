import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AddProjectComponent } from './add-project/add-project.component';
import { AddClientComponent } from './add-client/add-client.component';
import { ViewContactsComponent } from './view-contacts/view-contacts.component';
import { ViewSubscribersComponent } from './view-subscribers/view-subscribers.component';

const routes: Routes = [
  {
    path: '',
    component: AdminDashboardComponent,
    children: [
      { path: 'add-project', component: AddProjectComponent },
      { path: 'add-client', component: AddClientComponent },
      { path: 'contacts', component: ViewContactsComponent },
      { path: 'subscribers', component: ViewSubscribersComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
