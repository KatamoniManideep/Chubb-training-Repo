import { Router, Routes } from '@angular/router';
import { CourseShell } from './course-shell/course-shell';
import { CourseDetail } from './course-detail/course-detail';
import { CourseList } from './course-list/course-list';
import { Home } from './home/home';
import { Login } from './login/login';
import { inject } from '@angular/core';
import { AuthService } from './auth-service';
import { Dashboard, Profile, Progress } from './dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [() => inject(AuthService).user() !== null || inject(Router).createUrlTree(['/login'])],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'profile' },
      { path: 'profile', component: Profile },
      { path: 'progress', component: Progress },
    ],
  },
  {
    path: 'courses',
    component: CourseShell,
    children: [
      { path: '', component: CourseList },
      { path: ':id', component: CourseDetail },
    ],
  },
  { path: '**', redirectTo: '' },
];
