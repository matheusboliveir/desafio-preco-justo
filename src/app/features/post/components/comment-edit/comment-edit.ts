import { Component, inject, Input, signal } from '@angular/core';
import { Input as InputComponent } from '../../../../shared/components/ui/input/input';
import { DialogService } from '../../../../shared/services/dialog.service';
import { PostService } from '../../post.service';
import { Button } from '../../../../shared/components/ui/button/button';
import { Comment } from '../../../../@types/Comment';
@Component({
  selector: 'app-comment-edit',
  imports: [InputComponent, Button],
  templateUrl: './comment-edit.html',
  styleUrl: './comment-edit.css',
})
export class CommentEdit {
  @Input() public comment!: Comment;
  private dialog = inject(DialogService);
  public textTitle = signal<string>('');
  public textComment = signal<string>('');
  public textEmail = signal<string>('');

  private postService = inject(PostService);

  public ngOnInit(): void {
    this.textTitle.set(this.comment.name);
    this.textComment.set(this.comment.body);
    this.textEmail.set(this.comment.email);
  }

  public editComment() {
    this.postService
      .editComment(this.comment.id, this.textTitle(), this.textComment(), this.textEmail())
      .subscribe({
        next: (comment) => {
          this.dialog.hide(true, comment);
        },
      });
  }
}
