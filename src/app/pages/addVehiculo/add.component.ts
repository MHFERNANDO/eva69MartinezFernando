
import { Component, signal } from '@angular/core';
import { DecimalPipe, NgClass } from '@angular/common';
export interface Car {
  placa: string;
  propietario: string;
  marca: string;
  fabricacion: number;
  valor_comercial: number;
  impuesto: number;
  codigo_revision: string;
}

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [DecimalPipe, NgClass],
  templateUrl: './add.component.html'
})
export class AddComponent {
  placa = signal('');
  propietario = signal('');
  marca = signal('');
  fabricacion = signal(0);
  valor_comercial = signal(0);
  impuesto = signal(0);
  codigo_revision = signal('');
  errorMsg = signal('');

  cars = signal<Car[]>([
    {
      placa: 'ABC-123',
      propietario: 'Ana Perez',
      marca: 'Audi',
      fabricacion: 2009,
      valor_comercial: 10000,
      impuesto: 245.00,
      codigo_revision: 'ABC99'
    }
  ]);

  addVehiculo() {
    this.errorMsg.set('');

    const placaLimpia = this.placa().trim().toUpperCase();
    const propietarioLimpio = this.propietario().replace(/^\s+|\s+$/g, '');
    const marcaLimpia = this.marca().trim();
    const fab = Number(this.fabricacion());
    const valor = Number(this.valor_comercial());


    if (!placaLimpia || !propietarioLimpio || !marcaLimpia || !fab) {
      this.errorMsg.set('Todos los campos son obligatorios.');
      return;
    }

    if (placaLimpia.length < 4 || placaLimpia[3] !== '-') {
      this.errorMsg.set('La placa debe tener un guion en la cuarta posición (ej. ABC-123).');
      return;
    }

    if (valor < 0 || Number.isNaN(valor)) {
      this.errorMsg.set('El valor comercial no puede ser negativo.');
      return;
    }

    const existePlaca = this.cars().some(
      car => car.placa.toUpperCase() === placaLimpia
    );
    if (existePlaca) {
      this.errorMsg.set(`La placa ${placaLimpia} ya se encuentra registrada.`);
      return;
    }

    let imp = valor * 0.025;
    if (fab < 2010) {
      imp += imp * 0.10;
    }
    if (/^[aeiouáéíóú]/i.test(marcaLimpia)) {
      imp -= 30;
    }
    imp = Number(Math.max(0, imp).toFixed(2));


    const primerosTres = placaLimpia.slice(0, 3);
    const longitudPropietario = propietarioLimpio.length;
    const ultimoDigito = String(Math.trunc(fab)).slice(-1);
    const codigo = `${primerosTres}${longitudPropietario}${ultimoDigito}`;


    this.impuesto.set(imp);
    this.codigo_revision.set(codigo);

    const newCar: Car = {
      placa: placaLimpia,
      propietario: propietarioLimpio,
      marca: marcaLimpia,
      fabricacion: Math.trunc(fab),
      valor_comercial: valor,
      impuesto: imp,
      codigo_revision: codigo
    };

    this.cars.update(list => [...list, newCar]);
    this.resetField();
  }

  resetField() {
    this.placa.set('');
    this.propietario.set('');
    this.marca.set('');
    this.fabricacion.set(0);
    this.valor_comercial.set(0);
    this.impuesto.set(0);
    this.codigo_revision.set('');
  }
}




