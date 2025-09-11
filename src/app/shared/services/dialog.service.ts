import { Injectable } from '@angular/core';
import { btnColors } from '../../@types/CardButton';
import { BehaviorSubject, Observable } from 'rxjs';
import { DialogOptions } from '../../@types/DialogOptions';

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  private dialog = new BehaviorSubject<DialogOptions | undefined>(undefined);

  public get dialog$(): Observable<DialogOptions | undefined> {
    return this.dialog.asObservable();
  }

  public show(title: string, message: string, color: btnColors): void {
    this.dialog.next({ title, message, color });
  }

  public hide(): void {
    this.dialog.next(undefined);
  }
}
