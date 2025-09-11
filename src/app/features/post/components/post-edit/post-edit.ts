import { Component, inject, Input, input, OnInit, signal } from '@angular/core';
import { Input as InputComponent } from '../../../../shared/components/ui/input/input';
import { Button } from '../../../../shared/components/ui/button/button';
import { PostService } from '../../post.service';
import { DialogService } from '../../../../shared/services/dialog.service';
import { Post } from '../../../../@types/Post';

@Component({
  selector: 'app-post-edit',
  imports: [InputComponent, Button],
  templateUrl: './post-edit.html',
  styleUrl: './post-edit.css',
})
export class PostEdit implements OnInit {
  @Input() public post!: Post;
  private dialog = inject(DialogService);
  public textTitle = signal<string>('');
  public textComment = signal<string>('');

  private postService = inject(PostService);

  public ngOnInit(): void {
    this.textTitle.set(this.post.title);
    this.textComment.set(this.post.body);
  }

  public editPost() {
    this.postService.editPost(this.post.id, this.textTitle(), this.textComment()).subscribe({
      next: (post) => {
        this.dialog.hide(true, post);
      },
    });
  }
}
