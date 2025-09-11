import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { Post } from '../../@types/Post';
import { BehaviorSubject, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private readonly BASE = 'posts';
  private api = inject(ApiService);
  private posts: BehaviorSubject<Post[]> = new BehaviorSubject<Post[]>([]);

  public getPosts() {
    return this.api.get<Post[]>(this.BASE).pipe(
      switchMap((posts) => {
        this.posts.next(posts);
        return this.posts.asObservable();
      })
    );
  }
}
