import { ResolveFn, Router } from '@angular/router';
import { catchError, EMPTY, Observable } from 'rxjs';
import { inject } from '@angular/core';
import { PostService } from '../post.service';
import { PostDetail } from '../../../@types/Post';

export const postDetailResolver: ResolveFn<Observable<PostDetail>> = (route, state) => {
  const id = Number(route.paramMap.get('id'));
  const postService = inject(PostService);
  const router = inject(Router);
  return postService.getPostDetails(id).pipe(
    catchError(() => {
      router.navigate(['']);
      return EMPTY;
    })
  );
};
