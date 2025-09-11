import { IconProp } from '@fortawesome/fontawesome-svg-core';

export interface CardButton {
  icon: IconProp;
  color?: btnColors;
  action: (id?: string) => void;
}

export type btnColors = 'zinc' | 'red';
