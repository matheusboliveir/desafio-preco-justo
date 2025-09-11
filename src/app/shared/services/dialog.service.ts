import { Injectable, Type } from '@angular/core';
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

  public show(
    title: string,
    message: string | Type<any>,
    color: btnColors,
    callBack?: (data?: any) => void,
    data?: Record<string, any>
  ): void {
    this.dialog.next({ title, message, color, data, callBack });
  }

  public hide(callback = false, data?: any): void {
    if (callback && this.dialog.value?.callBack) {
      this.dialog.value.callBack(data);
    }
    this.dialog.next(undefined);
  }
}
