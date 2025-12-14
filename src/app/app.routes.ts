import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { TaskAdd } from './pages/task-add/task-add';
import { EditTask } from './pages/edit-task/edit-task';

export const routes: Routes = [
    { path: '', component: Home, title: 'Home' },
    { path: 'new-task', component: TaskAdd },
    { path: 'edit-task', component: Home },
    { path: 'edit-task/:id', component: EditTask },
];
