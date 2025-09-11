import { DialogService } from './../../../shared/services/dialog.service';
import { PostService } from './../post.service';
import { Post } from './../../../@types/Post';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../../@types/User';
import { Comment } from '../../../@types/Comment';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Card } from '../../../shared/components/ui/card/card';
import { Input } from '../../../shared/components/ui/input/input';
import { Button } from '../../../shared/components/ui/button/button';
import { PostEdit } from '../components/post-edit/post-edit';

@Component({
  selector: 'app-post-detail',
  imports: [CommonModule, Card, Input, Button],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.css',
})
export class PostDetail implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private postService = inject(PostService);
  private dialogService = inject(DialogService);
  private dataSubscriber!: Subscription;
  public user!: User;
  public post!: Post;
  public comments!: Comment[];
  public textTitle = signal<string>('');
  public textComment = signal<string>('');
  public textEmail = signal<string>('');

  public ngOnInit(): void {
    this.dataSubscriber = this.route.data.subscribe((data) => {
      const detail = data['details'] as PostDetail;
      this.post = detail.post;
      this.user = detail.user;
      this.comments = detail.comments;
    });
  }

  public ngOnDestroy(): void {
    this.dataSubscriber.unsubscribe();
  }

  public clickToDelete(): void {
    this.dialogService.show(
      'Are you sure?',
      'This action cannot be undone.',
      'red',
      this.deletePost.bind(this)
    );
  }

  public openEditModal() {
    this.dialogService.show(
      'Edit Post',
      PostEdit,
      'zinc',
      (data: Post) => {
        if (!data) return;
        this.post = data;
      },
      { postId: this.post.id }
    );
  }

  public sendComment(): void {
    const comment: Comment = {
      body: this.textComment(),
      name: this.textTitle(),
      email: this.textEmail(),
      postId: this.post.id,
      id: this.comments.length + 1,
    };
    this.comments.push(comment);
    this.textComment.set('');
    this.textEmail.set('');
    this.textTitle.set('');
    this.postService.sendComment(comment).subscribe({
      next: () => {
        this.dialogService.show('Success', 'Comment sent successfully!', 'zinc');
      },
      error: () => {
        this.comments.pop();
      },
    });
  }

  private deletePost(): void {
    this.postService.deletePost(this.post.id).subscribe(() => {
      this.dialogService.show('Success', 'Post deleted successfully!', 'zinc');
      this.router.navigate(['']);
    });
  }
}
