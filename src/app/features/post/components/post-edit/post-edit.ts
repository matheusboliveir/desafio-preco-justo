import { Component, inject, Input, input, signal } from '@angular/core';
import { Input as InputComponent } from '../../../../shared/components/ui/input/input';
import { Button } from '../../../../shared/components/ui/button/button';
import { PostService } from '../../post.service';
import { DialogService } from '../../../../shared/services/dialog.service';

@Component({
  selector: 'app-post-edit',
  imports: [InputComponent, Button],
  templateUrl: './post-edit.html',
  styleUrl: './post-edit.css',
})
export class PostEdit {
  @Input() public postId!: number;
  private dialog = inject(DialogService);
  public textTitle = signal<string>('');
  public textComment = signal<string>('');

  private postService = inject(PostService);

  public editPost() {
    this.postService.editPost(this.postId, this.textTitle(), this.textComment()).subscribe({
      next: (post) => {
        this.dialog.hide(true, post);
      },
    });
  }
}
