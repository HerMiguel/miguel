import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // <-- 1. Importante importar esto
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule], // <-- 2. Y agregarlo aquí
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  resultado: number | undefined;

  // Agrupamos todo por categorías
  inventario = {
    espadas: {
      ancha: 0, espadon: 0, pares: 0, clarent: 0, galas: 0, king: 0, tallada: 0
    },
    chaquetas: {
      mercenario: 0, cazador: 0, asesino: 0, real: 0, espectro: 0, acechador: 0, tenacidad: 0
    },
    zapatos: {
      mercenario: 0, cazador: 0, asesino: 0, real: 0, espectro: 0, acechador: 0, tenacidad: 0
    },
    habitos: {
      mercenario: 0, cazador: 0, asesino: 0, real: 0, espectro: 0, acechador: 0, tenacidad: 0
    }
  };

  calcular() {
    // Esta función suma absolutamente todo lo que esté en el inventario
    let total = 0;
    Object.values(this.inventario).forEach(categoria => {
      total += Object.values(categoria).reduce((sum, val) => sum + val, 0);
    });
    this.resultado = total;
  }

  validarLimite() {
  for (const cat in this.inventario) {
    // Accedemos a la categoría (espadas, chaquetas, etc.)
    const categoria = this.inventario[cat as keyof typeof this.inventario];

    for (const pieza in categoria) {
      const piezaKey = pieza as keyof typeof categoria;

      // Usamos (categoria as any) para que TS nos deje asignar el valor 
      // sin ponerse estricto con el tipo de dato interno
      if (categoria[piezaKey] > 100) {
        (categoria as any)[piezaKey] = 100;
      }
      
      if (categoria[piezaKey] < 0) {
        (categoria as any)[piezaKey] = 0;
      }
    }
  }
  this.calcular();
}
}