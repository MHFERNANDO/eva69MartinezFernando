import { Routes } from '@angular/router';
import {AddComponent} from './pages/addVehiculo/add.component'
import {ListComponent} from './pages/listarVehiculo/list.component'

export const routes: Routes = [
  {
    path: '',
    component: AddComponent
  },
  {
    path: 'list',
    component: ListComponent
  },

];
