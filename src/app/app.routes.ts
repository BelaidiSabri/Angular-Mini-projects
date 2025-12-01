import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./features/home/home-module').then(m => m.HomeModule)
  },
  {
    path: 'todo',
    loadChildren: () => import('./features/todo/todo-module').then(m => m.TodoModule)
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];