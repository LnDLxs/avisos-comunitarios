import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AvisosService } from '../../services/avisos';
import { Aviso } from '../../models/aviso';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-crear-aviso',
  templateUrl: './crear-aviso.page.html',
  styleUrls: ['./crear-aviso.page.scss'],
  standalone: false
})
export class CrearAvisoPage implements OnInit {

  titulo: string = '';
  descripcion: string = '';
  foto: string = '';

  constructor(
    private avisosService: AvisosService,
    private router: Router
  ) { }

  ngOnInit() {
  }

  async guardarAviso(form: NgForm) {
    if (form.invalid) {
      return;
    }

    const nuevoAviso: Aviso = {
      id: Date.now(),
      titulo: this.titulo,
      descripcion: this.descripcion,
      fecha: new Date().toISOString(),
      foto: this.foto
    };

    await this.avisosService.agregarAviso(nuevoAviso);

    this.titulo = '';
    this.descripcion = '';

    this.router.navigate(['/avisos']);
  }

  async tomarFoto() {
  const imagen = await Camera.getPhoto({
    quality: 80,
    allowEditing: false,
    resultType: CameraResultType.DataUrl,
    source: CameraSource.Camera
  });

  this.foto = imagen.dataUrl || '';
}
}