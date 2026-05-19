import { Component, OnInit } from '@angular/core';
import { AvisosService } from '../../services/avisos';
import { Aviso } from '../../models/aviso';
import { ModalController } from '@ionic/angular';
import { ConfirmarEliminarComponent } from '../../components/confirmar-eliminar/confirmar-eliminar.component';
@Component({
  selector: 'app-avisos',
  templateUrl: './avisos.page.html',
  styleUrls: ['./avisos.page.scss'],
  standalone: false
})
export class AvisosPage implements OnInit {

  avisos: Aviso[] = [];

  constructor(
  private avisosService: AvisosService,
  private modalCtrl: ModalController
) { }

  ngOnInit() {
  }

  async ionViewWillEnter() {
  this.avisos = await this.avisosService.obtenerAvisos();
}
 async eliminarAviso(id: number) {
  const modal = await this.modalCtrl.create({
    component: ConfirmarEliminarComponent
  });

  await modal.present();

  const { data } = await modal.onWillDismiss();

  if (data === true) {
    await this.avisosService.eliminarAviso(id);
    this.avisos = await this.avisosService.obtenerAvisos();
  }
}
}