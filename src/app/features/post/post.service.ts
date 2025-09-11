import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { Post, PostDetail } from '../../@types/Post';
import { BehaviorSubject, combineLatest, Observable, of, switchMap } from 'rxjs';
import { User } from '../../@types/User';
import { Comment } from '../../@types/Comment';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private readonly BASE = 'posts';
  private api = inject(ApiService);
  private posts!: BehaviorSubject<Post[]>;

  public getPosts(): Observable<Post[]> {
    return this.api.get<Post[]>(this.BASE).pipe(
      switchMap((posts) => {
        if (!this.posts) {
          this.posts = new BehaviorSubject<Post[]>(posts);
        }
        this.posts.next(posts);
        return this.posts.asObservable();
      })
    );
  }

  public getPostDetails(id: number): Observable<PostDetail> {
    const $posts = this.posts ? this.posts.asObservable() : this.getPosts();
    return $posts.pipe(
      switchMap((posts) => {
        const post = posts.find((p) => p.id === id);
        if (post) {
          return combineLatest({
            post: of(post),
            user: this.api.get<User>(`users/${post.userId}`),
            comments: this.api.get<Comment[]>(`${this.BASE}/${id}/comments`),
          });
        }
        throw new HttpErrorResponse({ status: 404, statusText: 'Post not found' });
      })
    );
  }

  public sendComment(comment: Comment): Observable<Comment> {
    return this.api.post<Comment>(`${this.BASE}/${comment.postId}/comments`, comment);
  }
}
