import { icon } from '@fortawesome/fontawesome-svg-core';
import { Component, computed, input, model } from '@angular/core';
import { IconButton } from '../ui/icon-button/icon-button';
import { faChevronRight, faChevronLeft } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-paginator',
  imports: [IconButton],
  templateUrl: './paginator.html',
  styleUrl: './paginator.css',
})
export class Paginator {
  public iconRight = faChevronRight;
  public iconLeft = faChevronLeft;
  private itemsPerPage = 10;

  public page = model(1);
  public totalItems = input<number>(1);
  public totalPages = computed(() => Math.ceil(this.totalItems() / this.itemsPerPage) || 1);

  public nextPage(): void {
    if (this.page() < this.totalPages()) {
      this.page.update((x) => ++x);
    }
  }
  public returnPage(): void {
    if (this.page() > 1) {
      this.page.update((x) => --x);
    }
  }
}
