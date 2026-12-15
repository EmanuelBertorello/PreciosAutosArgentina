import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AUTOS, CATEGORIAS, PORTADAS_TODOS, autosDe } from '../autos.data';
import { Footer } from '../footer/footer';
import { JuegoService } from '../juego.service';

@Component({
  selector: 'app-home',
  imports: [NgOptimizedImage, RouterLink, Footer],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly juego = inject(JuegoService);

  protected readonly categorias = CATEGORIAS.map((c) => ({
    ...c,
    cantidad: autosDe(c.id).length,
  }));
  protected readonly totalAutos = AUTOS.length;
  protected readonly portadasTodos = PORTADAS_TODOS;

  protected record(modo: string): number {
    return this.juego.records()[modo] ?? 0;
  }
}
