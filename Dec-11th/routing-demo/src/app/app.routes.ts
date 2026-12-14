import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Employees } from './employees/employees';
import { About } from './about/about';
import { EmployeeDetails } from './employee-details/employee-details';
import { NotFound } from './not-found/not-found';
import { Products } from './products/products';
import { ProductDetails } from './product-list/product-list';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'employees', component: Employees },
    {path:'employees/:id',component:EmployeeDetails},
    { path: 'about', component: About },
    {path:"products",component:Products},
    {path:"products/:id/:name",component:ProductDetails},
    {path:'**',component:NotFound}
];