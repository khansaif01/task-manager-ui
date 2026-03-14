import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  { path: '', component: MainLayout },
  { 
    path: 'tasks', 
    loadComponent: () => import('./features/tasks/task-list/task-list').then(m => m.TaskList) 
  },
  { 
    path: 'tasks/board', 
    loadComponent: () => import('./features/tasks/task-board/task-board').then(m => m.TaskBoard) 
  },
  { 
    path: 'tasks/form', 
    loadComponent: () => import('./features/tasks/task-form/task-form').then(m => m.TaskForm) 
  },
  // Add more routes here
];