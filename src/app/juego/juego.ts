import { ChangeDetectionStrategy, Component, computed, effect, inject, input, untracked } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Auto, CATEGORIAS } from '../autos.data';
import { CREDITOS } from '../fotos.data';
import { Footer } from '../footer/footer';
import { JuegoService, Lado, Modo } from '../juego.service';

@Component({
  selector: 'app-juego',
  imports: [NgOptimizedImage, RouterLink, Footer],
  templateUrl: './juego.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Juego {
  private readonly router = inject(Router);
  protected readonly juego = inject(JuegoService);

  /** Parámetro de la ruta `/jugar/:modo`. */
  readonly modo = input<string>();

  protected readonly lados: readonly Lado[] = ['a', 'b'];

  protected readonly titulo = computed(() => {
    const m = this.juego.modo();
    return m === 'todos' ? 'Todos mezclados' : (CATEGORIAS.find((c) => c.id === m)?.nombre ?? '');
  });

  constructor() {
    effect(() => {
      const m = this.modo();
      if (m === 'todos' || CATEGORIAS.some((c) => c.id === m)) {
        untracked(() => this.juego.iniciar(m as Modo));
      } else {
        void this.router.navigateByUrl('/');
      }
    });
  }

  protected auto(lado: Lado): Auto {
    return lado === 'a' ? this.juego.autoA() : this.juego.autoB();
  }

  protected precio(usd: number): string {
    return `US$ ${usd.toLocaleString('es-AR')}`;
  }

  protected credito(id: number) {
    return CREDITOS[id];
  }

  protected claseTarjeta(lado: Lado): string {
    const base =
      'group flex w-full flex-col overflow-hidden rounded-2xl border-2 bg-slate-800 text-left shadow-lg transition focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white';
    if (!this.juego.revelado()) {
      return `${base} border-slate-600 hover:-translate-y-1 hover:border-white cursor-pointer`;
    }
    return lado === this.juego.ganador()
      ? `${base} border-emerald-400`
      : `${base} border-slate-700 opacity-80`;
  }

  protected elegir(lado: Lado): void {
    this.juego.elegir(lado);
  }
}
