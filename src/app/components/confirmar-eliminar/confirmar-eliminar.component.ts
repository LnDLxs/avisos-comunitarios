import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-confirmar-eliminar',
  templateUrl: './confirmar-eliminar.component.html',
  styleUrls: ['./confirmar-eliminar.component.scss'],
  standalone: false
})
export class ConfirmarEliminarComponent {

  constructor(private modalCtrl: ModalController) {}

  cancelar() {
    this.modalCtrl.dismiss(false);
  }

  confirmar() {
    this.modalCtrl.dismiss(true);
  }
}