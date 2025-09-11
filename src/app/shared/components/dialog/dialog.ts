import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ComponentRef,
  effect,
  ElementRef,
  inject,
  OnInit,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { DialogService } from '../../services/dialog.service';
import { Button } from '../ui/button/button';
import { Card } from '../ui/card/card';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-dialog',
  imports: [CommonModule, Button, Card],
  templateUrl: './dialog.html',
  styleUrl: './dialog.css',
})
export class Dialog implements AfterViewInit {
  public dialog = inject(DialogService);
  public dialog$ = toSignal(this.dialog.dialog$);
  public container = viewChild('dynamicComponent', { read: ViewContainerRef });
  public modalBody = viewChild('modalBody', { read: ElementRef<HTMLDivElement> });
  private componentRef!: ComponentRef<any>;
  constructor() {
    effect(() => {
      const data = this.dialog$();
      const cont = this.container();
      cont?.clear();
      if (!data) return;
      if (this.componentRef) {
        this.componentRef.destroy();
      }
      if (typeof data.message !== 'string' && cont) {
        this.componentRef = cont.createComponent(data.message);
        if (data.data) {
          for (const [key, value] of Object.entries(data.data)) {
            this.componentRef.setInput(key, value);
          }
        }
        this.componentRef.changeDetectorRef.detectChanges();
      }
    });
  }

  public ngAfterViewInit(): void {
    this.modalBody()?.nativeElement.focus();
  }
}
