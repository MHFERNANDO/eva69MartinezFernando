import { Component } from '@angular/core';

  interface Car{
    placa: string;
    propietario: string;
    marca: string;
    fabricacion: number;
    valor_comercial:number;
    impuesto:number;
    codigo_revision: string;
  }

@Component({
  templateUrl: 'add.component.html'
})

export class AddComponent  {

}
