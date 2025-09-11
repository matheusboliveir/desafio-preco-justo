import { Type } from '@angular/core';
import { btnColors } from './CardButton';

export interface DialogOptions {
  title: string;
  message: string | Type<any>;
  data?: Record<string, any>;
  color: btnColors;
  callBack?: (data?: any) => void;
}
