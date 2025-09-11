import { Routes } from '@angular/router';
import { PostList } from './features/post/post-list/post-list';

export const routes: Routes = [
  {
    path: '',
    component: PostList,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
