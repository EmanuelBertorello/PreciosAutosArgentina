import { Injectable, computed, signal } from '@angular/core';
import { AUTOS, Auto, CategoriaId, autosDe } from './autos.data';

export type Fase = 'eligiendo' | 'acierto' | 'error';
export type Lado = 'a' | 'b';
export type Modo = CategoriaId | 'todos';

const CLAVE_RECORDS = 'precios-autos-records';

@Injectable({ providedIn: 'root' })
export class JuegoService {
  private mazo: Auto[] = [];
  readonly modo = signal<Modo>('todos');
  readonly autoA = signal<Auto>(AUTOS[0]);
  readonly autoB = signal<Auto>(AUTOS[1]);
  readonly fase = signal<Fase>('eligiendo');
  readonly elegido = signal<Lado | null>(null);
  readonly puntaje = signal(0);
  /** Récords por modo, ej. { autos: 7, lujo: 3 }. */
  readonly records = signal<Readonly<Record<string, number>>>(this.leerRecords());
  /** Se activa cuando la partida actual supera el récord guardado. */
  readonly nuevoRecord = signal(false);

  readonly record = computed(() => this.records()[this.modo()] ?? 0);
  /** El lado del auto más caro de la ronda actual. */
  readonly ganador = computed<Lado>(() =>
    this.autoA().precioUsd > this.autoB().precioUsd ? 'a' : 'b',
  );
  readonly revelado = computed(() => this.fase() !== 'eligiendo');

  /** Empieza una partida nueva en el modo indicado. */
  iniciar(modo: Modo): void {
    this.modo.set(modo);
    this.mazo = [];
    this.puntaje.set(0);
    this.nuevoRecord.set(false);
    this.nuevaRonda();
  }

  elegir(lado: Lado): void {
    if (this.fase() !== 'eligiendo') return;
    this.elegido.set(lado);

    if (lado === this.ganador()) {
      this.puntaje.update((p) => p + 1);
      this.fase.set('acierto');
    } else {
      this.fase.set('error');
    }

    if (this.puntaje() > this.record()) {
      this.records.update((r) => ({ ...r, [this.modo()]: this.puntaje() }));
      this.nuevoRecord.set(true);
      this.guardarRecords();
    }
  }

  siguiente(): void {
    this.nuevaRonda();
  }

  reiniciar(): void {
    this.iniciar(this.modo());
  }

  private nuevaRonda(): void {
    const recientes = [this.autoA().id, this.autoB().id];
    const a = this.sacar(recientes);
    const b = this.sacar([...recientes, a.id], a.precioUsd);
    this.autoA.set(a);
    this.autoB.set(b);
    this.elegido.set(null);
    this.fase.set('eligiendo');
  }

  /**
   * Saca un auto del mazo (mezclado, sin reponer hasta agotarlo) para que no se repitan.
   * Evita los ids indicados y, si se pide, un precio igual (no habría respuesta correcta).
   */
  private sacar(excluirIds: readonly number[], precioProhibido?: number): Auto {
    const sirve = (x: Auto): boolean => !excluirIds.includes(x.id) && x.precioUsd !== precioProhibido;
    let i = this.mazo.findIndex(sirve);
    if (i === -1) {
      this.mazo = this.barajar(autosDe(this.modo()));
      i = this.mazo.findIndex(sirve);
    }
    return this.mazo.splice(i === -1 ? 0 : i, 1)[0];
  }

  private barajar(lista: readonly Auto[]): Auto[] {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  private leerRecords(): Record<string, number> {
    try {
      const crudo = localStorage.getItem(CLAVE_RECORDS);
      return crudo ? (JSON.parse(crudo) as Record<string, number>) : {};
    } catch {
      return {};
    }
  }

  private guardarRecords(): void {
    try {
      localStorage.setItem(CLAVE_RECORDS, JSON.stringify(this.records()));
    } catch {
      // Sin almacenamiento disponible: el récord vive solo en memoria.
    }
  }
}
