import { Routes } from '@angular/router';
import { News } from './components/news/news';

export const routes: Routes = [
    {
        path: 'news',
        component: News,
    },
    {
        path: '',
        component: News
    }
];
