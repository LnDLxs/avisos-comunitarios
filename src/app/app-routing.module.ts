import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'avisos',
    pathMatch: 'full'
  },
  {
    path: 'avisos',
    loadChildren: () => import('./pages/avisos/avisos.module').then(m => m.AvisosPageModule)
  },
  {
    path: 'crear-aviso',
    loadChildren: () => import('./pages/crear-aviso/crear-aviso.module').then(m => m.CrearAvisoPageModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule {}