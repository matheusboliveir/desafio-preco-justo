import { Routes } from '@angular/router';
import { PostList } from './features/post/post-list/post-list';
import { postDetailResolver } from './features/post/post-detail/post-detail-resolver';

export const routes: Routes = [
  {
    path: '',
    component: PostList,
  },
  {
    path: 'detail/:id',
    resolve: {
      details: postDetailResolver,
    },
    loadComponent: () =>
      import('./features/post/post-detail/post-detail').then((m) => m.PostDetail),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
