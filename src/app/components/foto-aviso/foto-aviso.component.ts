import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-foto-aviso',
  templateUrl: './foto-aviso.component.html',
  styleUrls: ['./foto-aviso.component.scss'],
  standalone: false
})
export class FotoAvisoComponent {
  @Input() foto: string = '';
}