import { Component, input } from '@angular/core';
import { CardButton } from '../../../../@types/CardButton';
import { IconButton } from '../icon-button/icon-button';

@Component({
  selector: 'app-card',
  imports: [IconButton],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  public title = input<string>();
  public id = input<string>();
  public buttons = input<CardButton[]>();
}
