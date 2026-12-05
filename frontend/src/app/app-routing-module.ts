import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth-guard';
import { Customers } from './ui/customers/customers';
import { Products } from './ui/products/products';

const routes: Routes = [
  { path: 'products', component: Products, canActivate: [AuthGuard], data: { roles: ['ADMIN'] } },
  { path: 'customers', component: Customers, canActivate: [AuthGuard], data: { roles: ['USER'] } }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
