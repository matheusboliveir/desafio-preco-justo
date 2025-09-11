import { Component, computed, effect, inject, OnInit, signal } from '@angular/core';
import { PostService } from '../post.service';
import { CommonModule } from '@angular/common';
import { Card } from '../../../shared/components/ui/card/card';
import { faEye } from '@fortawesome/free-solid-svg-icons';
import { CardButton } from '../../../@types/CardButton';
import { Paginator } from '../../../shared/components/paginator/paginator';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { Input } from '../../../shared/components/ui/input/input';

@Component({
  selector: 'app-post-list',
  imports: [CommonModule, Card, Paginator, Input],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList {
  private postService = inject(PostService);
  private router = inject(Router);
  public cardButtons: CardButton[] = [{ icon: faEye, action: this.sendToPostDetail.bind(this) }];
  public page = signal(1);
  public searchInput = signal('');
  public pageSize = 10;
  public posts = toSignal(this.postService.getPosts());
  private timer!: ReturnType<typeof setTimeout>;
  private debouncedValue = signal('');

  constructor() {
    effect(() => {
      const value = this.searchInput();
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.debouncedValue.set(value);
      }, 500);
    });
  }

  public paginatedPosts = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    let postsFiltred = this.posts();
    const search = this.debouncedValue().toLowerCase().trim();
    if (search) {
      postsFiltred = postsFiltred?.filter(
        (post) =>
          post.title.toLowerCase().includes(search) || post.body.toLowerCase().includes(search)
      );
    }
    return postsFiltred?.slice(start, start + this.pageSize) || [];
  });

  private sendToPostDetail(id?: string) {
    if (id) {
      void this.router.navigate(['detail', id]);
    }
  }
}
