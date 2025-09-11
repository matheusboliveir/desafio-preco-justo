import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { DialogService } from '../../services/dialog.service';
import { Button } from '../ui/button/button';
import { Card } from '../ui/card/card';

@Component({
  selector: 'app-dialog',
  imports: [CommonModule, Button, Card],
  templateUrl: './dialog.html',
  styleUrl: './dialog.css',
})
export class Dialog {
  public dialog = inject(DialogService);
}
