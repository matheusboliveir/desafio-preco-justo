import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { PostService } from '../post.service';
import { CommonModule } from '@angular/common';
import { Card } from '../../../shared/components/ui/card/card';
import { faEye } from '@fortawesome/free-solid-svg-icons';
import { CardButton } from '../../../@types/CardButton';
import { Paginator } from '../../../shared/components/paginator/paginator';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

@Component({
  selector: 'app-post-list',
  imports: [CommonModule, Card, Paginator],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList {
  private postService = inject(PostService);
  private router = inject(Router);
  public cardButtons: CardButton[] = [{ icon: faEye, action: this.sendToPostDetail.bind(this) }];
  public page = signal(1);
  public pageSize = 10;
  public posts = toSignal(this.postService.getPosts());

  public paginatedPosts = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.posts()?.slice(start, start + this.pageSize) || [];
  });

  private sendToPostDetail(id?: string) {
    if (id) {
      void this.router.navigate(['detail', id]);
    }
  }
}
