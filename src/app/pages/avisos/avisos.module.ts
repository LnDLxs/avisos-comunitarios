import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AvisoCardComponent } from '../../components/aviso-card/aviso-card.component';
import { IonicModule } from '@ionic/angular';
import { ConfirmarEliminarComponent } from '../../components/confirmar-eliminar/confirmar-eliminar.component';
import { AvisosPageRoutingModule } from './avisos-routing.module';

import { AvisosPage } from './avisos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AvisosPageRoutingModule,
  ],
  declarations: [AvisosPage, AvisoCardComponent,ConfirmarEliminarComponent]
})
export class AvisosPageModule {}
