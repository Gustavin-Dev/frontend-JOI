import { Routes } from '@angular/router';
import { InicioComponent } from './components/inicio/inicio.component';
import { HomeComponent } from './components/home/home.component';
import { DispositivosIrComponent } from './components/dispositivos-ir/dispositivos-ir.component';
import { MinhaJoiComponent } from './components/minha-joi/minha-joi.component';
import { SobreNosComponent } from './components/sobre-nos/sobre-nos.component';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'sobre-nos', component: SobreNosComponent },
  { path: 'home', component: HomeComponent },
  { path: 'minha-joi', component: MinhaJoiComponent },
  { path: 'dispositivos-ir', component: DispositivosIrComponent },
  { path: '**', redirectTo: '' },
];
