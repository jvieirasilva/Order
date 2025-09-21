import { Routes } from '@angular/router';
import { RegisterComponent } from './pages/register/register.component';
import { LoginComponent } from './pages/login/login.component';
import { AddressComponent } from './pages/address/address.component';
import { CustomerComponent } from './pages/customer/customer.component';
import { ItemComponent } from './pages/item/item.component';
import { OrderComponent } from './pages/order/order.component';
import { ProducerComponent } from './pages/producer/producer.component';
import { ProductComponent } from './pages/product/product.component';
import { Status2Component } from './pages/status2/status2.component';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'register', component: RegisterComponent },
    { path: 'login', component: LoginComponent },
    { path: 'address', component: AddressComponent },
    { path: 'customer', component: CustomerComponent },
    { path: 'item', component: ItemComponent },
    { path: 'order', component: OrderComponent },
    { path: 'producer', component: ProducerComponent },
    { path: 'product', component: ProductComponent },
    { path: 'status2', component: Status2Component },
    { path: '**', redirectTo: 'login' }

];
