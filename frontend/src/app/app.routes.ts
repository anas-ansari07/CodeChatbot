import { Routes } from '@angular/router';
import { LoginComponent } from './Auth/login/login.component';
import { AppComponent } from './app.component';
import { authGuard } from './auth.guard';


export const routes: Routes = [
     
     { path: '', redirectTo: 'login', pathMatch: 'full' },
     { path: 'login', component: LoginComponent },
     { path: 'app', component: AppComponent, canActivate : [authGuard] }
    
];
