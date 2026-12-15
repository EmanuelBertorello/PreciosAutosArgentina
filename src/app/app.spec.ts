import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { Home } from './home/home';
import { AUTOS, CATEGORIAS, autosDe } from './autos.data';
import { JuegoService } from './juego.service';

describe('App', () => {
  it('should create the app', async () => {
    await TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([])] }).compileComponents();
    expect(TestBed.createComponent(App).componentInstance).toBeTruthy();
  });
});

describe('Home', () => {
  it('muestra el título y un enlace por categoría más el modo mezclado', async () => {
    await TestBed.configureTestingModule({ imports: [Home], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('¿Cuál vale más?');
    expect(el.querySelectorAll('#titulo-categorias + ul a').length).toBe(CATEGORIAS.length + 1);
  });
});

describe('Datos', () => {
  it('cada categoría tiene al menos 5 autos', () => {
    for (const c of CATEGORIAS) {
      expect(autosDe(c.id).length).toBeGreaterThanOrEqual(5);
    }
  });

  it('los ids son únicos', () => {
    expect(new Set(AUTOS.map((a) => a.id)).size).toBe(AUTOS.length);
  });
});

describe('JuegoService', () => {
  it('suma un punto al elegir el auto más caro', () => {
    const juego = TestBed.inject(JuegoService);
    juego.iniciar('autos');
    juego.elegir(juego.ganador());
    expect(juego.puntaje()).toBe(1);
    expect(juego.fase()).toBe('acierto');
  });

  it('termina la partida al elegir el auto más barato', () => {
    const juego = TestBed.inject(JuegoService);
    juego.iniciar('autos');
    juego.elegir(juego.ganador() === 'a' ? 'b' : 'a');
    expect(juego.fase()).toBe('error');
    expect(juego.puntaje()).toBe(0);
  });

  it('no repite ningún auto en rondas consecutivas', () => {
    const juego = TestBed.inject(JuegoService);
    for (const modo of ['autos', 'suv', 'camionetas', 'lujo', 'electricos', 'todos'] as const) {
      juego.iniciar(modo);
      let previos = [juego.autoA().id, juego.autoB().id];
      for (let i = 0; i < 300; i++) {
        juego.siguiente();
        const actuales = [juego.autoA().id, juego.autoB().id];
        expect(actuales.some((id) => previos.includes(id))).toBe(false);
        previos = actuales;
      }
    }
  });

  it('recorre todo el mazo antes de repetir un auto', () => {
    const juego = TestBed.inject(JuegoService);
    juego.iniciar('lujo');
    const vistos = new Set<number>([juego.autoA().id, juego.autoB().id]);
    const rondas = Math.floor(autosDe('lujo').length / 2) - 1;
    for (let i = 0; i < rondas; i++) {
      juego.siguiente();
      expect(vistos.has(juego.autoA().id)).toBe(false);
      expect(vistos.has(juego.autoB().id)).toBe(false);
      vistos.add(juego.autoA().id);
      vistos.add(juego.autoB().id);
    }
  });

  it('solo arma rondas con autos de la categoría elegida y precios distintos', () => {
    const juego = TestBed.inject(JuegoService);
    juego.iniciar('camionetas');
    for (let i = 0; i < 200; i++) {
      juego.siguiente();
      expect(juego.autoA().categoria).toBe('camionetas');
      expect(juego.autoB().categoria).toBe('camionetas');
      expect(juego.autoA().precioUsd).not.toBe(juego.autoB().precioUsd);
    }
  });
});
