import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class HomePage {

  display: string = '0';
  numeroAnterior: number = 0;
  operador: string = '';
  esperandoNuevo: boolean = false;

  agregarNumero(num: string) {
    if (num === '.' && this.display.includes('.')) return;

    if (this.display === '0' || this.esperandoNuevo) {
      this.display = num === '.' ? '0.' : num;
      this.esperandoNuevo = false;
    } else {
      this.display += num;
    }
  }

  agregarOperacion(op: string) {
    if (this.operador && !this.esperandoNuevo) {
      this.calcular();
    }
    this.numeroAnterior = parseFloat(this.display);
    this.operador = op;
    this.esperandoNuevo = true;
  }

  calcular() {
    if (!this.operador || this.esperandoNuevo) return;
    const actual = parseFloat(this.display);

    switch (this.operador) {
      case '+': this.display = (this.numeroAnterior + actual).toString(); break;
      case '-': this.display = (this.numeroAnterior - actual).toString(); break;
      case '*': this.display = (this.numeroAnterior * actual).toString(); break;
      case '/': this.display = actual !== 0
        ? (this.numeroAnterior / actual).toString() : 'Error'; break;
    }

    this.operador = '';
    this.esperandoNuevo = true;
  }

  limpiar() {
    this.display = '0';
    this.numeroAnterior = 0;
    this.operador = '';
    this.esperandoNuevo = false;
  }

  toggleSign() {
    const val = parseFloat(this.display);
    if (val !== 0) this.display = (val * -1).toString();
  }

  porcentaje() {
    this.display = (parseFloat(this.display) / 100).toString();
  }
}