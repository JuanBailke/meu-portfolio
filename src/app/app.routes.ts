import { Routes } from '@angular/router';
import { Home} from './features/home/home';
import { Projetos } from './features/projetos/projetos';
import { Conhecimentos } from './features/conhecimentos/conhecimentos';
import { Sobre } from './features/sobre/sobre';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'projetos', component: Projetos },
  { path: 'conhecimentos', component: Conhecimentos },
  { path: 'sobre', component: Sobre },
  { path: '**', redirectTo: '' },
];
