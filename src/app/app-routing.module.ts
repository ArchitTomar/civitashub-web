import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './landing/landing.component';

const routes: Routes = [

  // ✅ DEFAULT LANDING PAGE
  { path: '', component: LandingComponent },

  // ✅ ADMIN PANEL (LAZY LOADED)
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.module')
        .then(m => m.AdminModule)
  },

  // ✅ FALLBACK (NO MANUAL URL TYPING CONFUSION)
  { path: '**', redirectTo: '' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
