import { Routes } from '@angular/router';
import { LoginComponent } from './componants/login/login.component';
import { RegisterComponent } from './componants/register/register.component';
import { UploadAiComponent } from './componants/upload-ai/upload-ai.component';
import { authGuard } from './Guard/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'upload', component: UploadAiComponent, canActivate: [authGuard] },

  { path: '**', redirectTo: '' },
];
