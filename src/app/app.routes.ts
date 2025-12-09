import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { TaskAdd } from './pages/task-add/task-add';

export const routes: Routes = [
    { path: '', component: Home, title: 'Home' },
    { path: 'new-task', component: TaskAdd }
];
