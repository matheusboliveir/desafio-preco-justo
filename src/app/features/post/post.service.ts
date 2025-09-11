import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { Post, PostDetail } from '../../@types/Post';
import {
  BehaviorSubject,
  catchError,
  combineLatest,
  EMPTY,
  find,
  Observable,
  of,
  switchMap,
} from 'rxjs';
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
    return this.posts
      ? this.posts.asObservable()
      : this.api.get<Post[]>(this.BASE).pipe(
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

  public deleteComment(id: number): Observable<void> {
    return this.api.delete<void>(`comments/${id}`);
  }

  public deletePost(id: number): Observable<void> {
    const oldPosts = structuredClone(this.posts.value);
    const newPostArr = this.posts.value.filter((p) => p.id !== id);
    this.posts.next(newPostArr);
    return this.api.delete<void>(`${this.BASE}/${id}`).pipe(
      catchError(() => {
        this.posts.next(oldPosts);
        return EMPTY;
      })
    );
  }

  public editComment(id: number, name: string, body: string, email: string): Observable<Comment> {
    return this.api.put<Comment>(`comments/${id}`, { id, name, body, email });
  }

  public editPost(id: number, title: string, body: string): Observable<Post> {
    const oldPosts = structuredClone(this.posts.value);
    const post = this.posts.value.map((p) => {
      if (p.id === id) {
        p.title = title;
        p.body = body;
      }
      return p;
    });
    this.posts.next(post);
    return this.api.put<Post>(`${this.BASE}/${id}`, { id, title, body }).pipe(
      catchError(() => {
        this.posts.next(oldPosts);
        return of(oldPosts.find((p) => p.id === id)!);
      })
    );
  }
}
