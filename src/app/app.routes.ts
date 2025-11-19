import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { DoctorsComponent } from './doctors/doctors.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { DrugsComponent } from './drugs/drugs.component';
import { CartComponent } from './cart/cart.component';
import { RoshetaComponent } from './rosheta/rosheta.component';
import { SignComponent } from './sign/sign.component';
import { SignupComponent } from './signup/signup.component';
export const routes: Routes = [
    {path:'', redirectTo:'home', pathMatch:'full'},
    {path:'home',component:HomeComponent},
    {path: 'doctors', component: DoctorsComponent},
    {path: 'app', component: AppointmentComponent},
    {path: 'drugs', component: DrugsComponent},
    {path: 'cart', component: CartComponent},
    {path: 'doses', component: RoshetaComponent},
    {path: 'sign', component: SignComponent},
    {path:'signup', component:SignupComponent},
    {path:'**',component:HomeComponent}
];
