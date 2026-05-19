import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Aviso } from '../models/aviso';

@Injectable({
  providedIn: 'root'
})
export class AvisosService {

  private avisos: Aviso[] = [];

  constructor() {
    this.cargarAvisos();
  }

  async cargarAvisos() {

    const { value } = await Preferences.get({
      key: 'avisos'
    });

    this.avisos = value ? JSON.parse(value) : [];
  }

 async obtenerAvisos(): Promise<Aviso[]> {
  await this.cargarAvisos();
  return this.avisos;
}

  async agregarAviso(aviso: Aviso) {

    this.avisos.push(aviso);

    await Preferences.set({
      key: 'avisos',
      value: JSON.stringify(this.avisos)
    });
  }

  async eliminarAviso(id: number) {

    this.avisos = this.avisos.filter(
      aviso => aviso.id !== id
    );

    await Preferences.set({
      key: 'avisos',
      value: JSON.stringify(this.avisos)
    });
  }

}