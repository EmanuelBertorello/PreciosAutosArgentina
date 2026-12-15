export type CategoriaId = 'autos' | 'suv' | 'camionetas' | 'lujo' | 'electricos';

export interface Categoria {
  readonly id: CategoriaId;
  readonly nombre: string;
  readonly descripcion: string;
  /** Id del auto cuya foto se usa de portada. */
  readonly portada: number;
  readonly color: string;
}

/** Fotos del collage del modo "todos mezclados". */
export const PORTADAS_TODOS: readonly number[] = [8, 13, 19, 28];

export const CATEGORIAS: readonly Categoria[] = [
  { id: 'autos', nombre: 'Autos', descripcion: 'Hatchs y sedanes del día a día', portada: 15, color: '#2563eb' },
  { id: 'suv', nombre: 'SUV', descripcion: 'Crossovers y todoterreno familiares', portada: 13, color: '#15803d' },
  { id: 'camionetas', nombre: 'Camionetas', descripcion: 'Pickups chicas, medianas y grandes', portada: 19, color: '#b45309' },
  { id: 'lujo', nombre: 'Lujo y deportivos', descripcion: 'Premium, alta gama y superdeportivos', portada: 28, color: '#7c3aed' },
  { id: 'electricos', nombre: 'Eléctricos e híbridos', descripcion: 'La nueva era sin (o con poca) nafta', portada: 39, color: '#0d9488' },
];

export interface Auto {
  readonly id: number;
  readonly categoria: CategoriaId;
  readonly marca: string;
  readonly modelo: string;
  readonly anio: number;
  /** Motor, ej. "1.0 Firefly 3 cil." */
  readonly motor: string;
  readonly potenciaCv: number;
  readonly transmision: string;
  readonly combustible: 'Nafta' | 'Diésel' | 'Eléctrico' | 'Híbrido';
  /** Precio de referencia aproximado en USD (mercado argentino). */
  readonly precioUsd: number;
  /** Color de acento de la tarjeta si no hay foto (hex). */
  readonly color: string;
}


const COLOR_MARCA: Readonly<Record<string, string>> = {
  'Fiat': '#e11d48', 'Renault': '#f59e0b', 'Citroën': '#7c3aed', 'Volkswagen': '#2563eb', 'Chevrolet': '#ca8a04',
  'Peugeot': '#0891b2', 'Toyota': '#dc2626', 'Nissan': '#be123c', 'Jeep': '#15803d', 'Honda': '#b91c1c',
  'Ford': '#1d4ed8', 'BMW': '#0ea5e9', 'Audi': '#475569', 'Mercedes-Benz': '#64748b', 'Porsche': '#a16207',
  'Volvo': '#0f766e', 'Land Rover': '#166534', 'BYD': '#0d9488', 'Tesla': '#b91c1c', 'Lexus': '#7c2d12',
};
const colorDe = (marca: string): string => COLOR_MARCA[marca] ?? '#475569';

// Precios y fichas técnicas aproximados, de referencia: editá esta lista para actualizarlos.
const BASE: readonly Auto[] = [
  // ── Autos ──
  { id: 1, categoria: 'autos', marca: 'Fiat', modelo: 'Mobi', anio: 2025, motor: '1.0 Firefly 3 cil.', potenciaCv: 75, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 13500, color: '#e11d48' },
  { id: 2, categoria: 'autos', marca: 'Renault', modelo: 'Kwid', anio: 2025, motor: '1.0 SCe 3 cil.', potenciaCv: 66, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 14000, color: '#f59e0b' },
  { id: 3, categoria: 'autos', marca: 'Citroën', modelo: 'C3', anio: 2025, motor: '1.6 VTi 16v', potenciaCv: 115, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 17500, color: '#7c3aed' },
  { id: 4, categoria: 'autos', marca: 'Volkswagen', modelo: 'Polo Track', anio: 2025, motor: '1.0 MPI 3 cil.', potenciaCv: 84, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 18500, color: '#2563eb' },
  { id: 5, categoria: 'autos', marca: 'Chevrolet', modelo: 'Onix', anio: 2025, motor: '1.0 Turbo 3 cil.', potenciaCv: 116, transmision: 'Manual 6v', combustible: 'Nafta', precioUsd: 20500, color: '#ca8a04' },
  { id: 6, categoria: 'autos', marca: 'Peugeot', modelo: '208', anio: 2025, motor: '1.6 16v', potenciaCv: 115, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 22000, color: '#0891b2' },
  { id: 7, categoria: 'autos', marca: 'Fiat', modelo: 'Cronos', anio: 2025, motor: '1.3 Firefly', potenciaCv: 99, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 21000, color: '#e11d48' },
  { id: 8, categoria: 'autos', marca: 'Toyota', modelo: 'Yaris', anio: 2025, motor: '1.5 VVT-i', potenciaCv: 107, transmision: 'CVT', combustible: 'Nafta', precioUsd: 24500, color: '#dc2626' },
  { id: 9, categoria: 'autos', marca: 'Volkswagen', modelo: 'Virtus', anio: 2025, motor: '1.6 MSI', potenciaCv: 110, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 26000, color: '#2563eb' },
  { id: 15, categoria: 'autos', marca: 'Toyota', modelo: 'Corolla', anio: 2025, motor: '2.0 Dynamic Force', potenciaCv: 170, transmision: 'CVT', combustible: 'Nafta', precioUsd: 36500, color: '#dc2626' },
  { id: 33, categoria: 'autos', marca: 'Toyota', modelo: 'Etios', anio: 2022, motor: '1.5 16v', potenciaCv: 107, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 11500, color: '#dc2626' },
  { id: 34, categoria: 'autos', marca: 'Volkswagen', modelo: 'Gol Trend', anio: 2020, motor: '1.6 MSI', potenciaCv: 101, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 9500, color: '#2563eb' },
  { id: 35, categoria: 'autos', marca: 'Fiat', modelo: 'Palio', anio: 2018, motor: '1.4 Fire', potenciaCv: 85, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 6500, color: '#e11d48' },
  { id: 36, categoria: 'autos', marca: 'Renault', modelo: 'Sandero', anio: 2021, motor: '1.6 SCe 16v', potenciaCv: 110, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 10500, color: '#f59e0b' },

  // ── SUV ──
  { id: 10, categoria: 'suv', marca: 'Nissan', modelo: 'Kicks', anio: 2025, motor: '1.6 16v', potenciaCv: 118, transmision: 'CVT', combustible: 'Nafta', precioUsd: 28500, color: '#be123c' },
  { id: 11, categoria: 'suv', marca: 'Renault', modelo: 'Duster', anio: 2025, motor: '1.6 16v', potenciaCv: 115, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 27500, color: '#f59e0b' },
  { id: 12, categoria: 'suv', marca: 'Fiat', modelo: 'Pulse', anio: 2025, motor: '1.3 Firefly', potenciaCv: 99, transmision: 'CVT', combustible: 'Nafta', precioUsd: 25500, color: '#e11d48' },
  { id: 13, categoria: 'suv', marca: 'Jeep', modelo: 'Renegade', anio: 2025, motor: '1.3 Turbo', potenciaCv: 185, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 33000, color: '#15803d' },
  { id: 14, categoria: 'suv', marca: 'Honda', modelo: 'HR-V', anio: 2025, motor: '1.5 i-VTEC', potenciaCv: 126, transmision: 'CVT', combustible: 'Nafta', precioUsd: 37000, color: '#b91c1c' },
  { id: 16, categoria: 'suv', marca: 'Volkswagen', modelo: 'Taos', anio: 2025, motor: '1.4 TSI', potenciaCv: 150, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 38500, color: '#2563eb' },
  { id: 17, categoria: 'suv', marca: 'Peugeot', modelo: '2008', anio: 2025, motor: '1.6 THP', potenciaCv: 165, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 31500, color: '#0891b2' },
  { id: 21, categoria: 'suv', marca: 'Toyota', modelo: 'SW4', anio: 2025, motor: '2.8 TDI', potenciaCv: 204, transmision: 'Automática 6v 4x4', combustible: 'Diésel', precioUsd: 66000, color: '#dc2626' },
  { id: 22, categoria: 'suv', marca: 'Chevrolet', modelo: 'Tracker', anio: 2025, motor: '1.2 Turbo', potenciaCv: 133, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 29500, color: '#ca8a04' },

  // ── Camionetas ──
  { id: 41, categoria: 'camionetas', marca: 'Fiat', modelo: 'Strada', anio: 2025, motor: '1.3 Firefly', potenciaCv: 99, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 22000, color: '#e11d48' },
  { id: 42, categoria: 'camionetas', marca: 'Fiat', modelo: 'Toro', anio: 2025, motor: '1.3 Turbo', potenciaCv: 180, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 33500, color: '#e11d48' },
  { id: 18, categoria: 'camionetas', marca: 'Ford', modelo: 'Ranger XLS', anio: 2025, motor: '2.0 Turbo Diésel', potenciaCv: 170, transmision: 'Automática 6v', combustible: 'Diésel', precioUsd: 42000, color: '#1d4ed8' },
  { id: 44, categoria: 'camionetas', marca: 'Nissan', modelo: 'Frontier', anio: 2025, motor: '2.3 Bi-Turbo Diésel', potenciaCv: 190, transmision: 'Automática 7v 4x4', combustible: 'Diésel', precioUsd: 45000, color: '#be123c' },
  { id: 43, categoria: 'camionetas', marca: 'Chevrolet', modelo: 'S10', anio: 2025, motor: '2.8 Duramax Diésel', potenciaCv: 200, transmision: 'Automática 6v 4x4', combustible: 'Diésel', precioUsd: 46000, color: '#ca8a04' },
  { id: 45, categoria: 'camionetas', marca: 'Ford', modelo: 'Maverick', anio: 2025, motor: '2.0 EcoBoost', potenciaCv: 253, transmision: 'Automática 8v AWD', combustible: 'Nafta', precioUsd: 49000, color: '#1d4ed8' },
  { id: 19, categoria: 'camionetas', marca: 'Toyota', modelo: 'Hilux SRV', anio: 2025, motor: '2.8 TDI', potenciaCv: 204, transmision: 'Automática 6v 4x4', combustible: 'Diésel', precioUsd: 55000, color: '#dc2626' },
  { id: 20, categoria: 'camionetas', marca: 'Volkswagen', modelo: 'Amarok V6', anio: 2025, motor: '3.0 V6 TDI', potenciaCv: 258, transmision: 'Automática 10v 4x4', combustible: 'Diésel', precioUsd: 62000, color: '#2563eb' },
  { id: 46, categoria: 'camionetas', marca: 'Ram', modelo: '1500', anio: 2025, motor: '5.7 HEMI V8', potenciaCv: 395, transmision: 'Automática 8v 4x4', combustible: 'Nafta', precioUsd: 85000, color: '#7f1d1d' },

  // ── Lujo y deportivos ──
  { id: 23, categoria: 'lujo', marca: 'BMW', modelo: 'Serie 1', anio: 2025, motor: '1.5 Turbo 3 cil.', potenciaCv: 140, transmision: 'Automática 7v', combustible: 'Nafta', precioUsd: 52000, color: '#0ea5e9' },
  { id: 24, categoria: 'lujo', marca: 'Audi', modelo: 'A3 Sedán', anio: 2025, motor: '1.4 TFSI', potenciaCv: 150, transmision: 'S tronic 7v', combustible: 'Nafta', precioUsd: 58000, color: '#475569' },
  { id: 29, categoria: 'lujo', marca: 'Volvo', modelo: 'XC60', anio: 2025, motor: '2.0 Turbo mild-hybrid', potenciaCv: 250, transmision: 'Automática 8v AWD', combustible: 'Híbrido', precioUsd: 82000, color: '#0f766e' },
  { id: 25, categoria: 'lujo', marca: 'Mercedes-Benz', modelo: 'Clase C', anio: 2025, motor: '2.0 Turbo', potenciaCv: 204, transmision: 'Automática 9v', combustible: 'Nafta', precioUsd: 85000, color: '#64748b' },
  { id: 40, categoria: 'lujo', marca: 'Lexus', modelo: 'NX', anio: 2025, motor: '2.5 híbrido', potenciaCv: 243, transmision: 'CVT AWD', combustible: 'Híbrido', precioUsd: 88000, color: '#7c2d12' },
  { id: 26, categoria: 'lujo', marca: 'BMW', modelo: 'X3', anio: 2025, motor: '2.0 Turbo', potenciaCv: 190, transmision: 'Automática 8v AWD', combustible: 'Nafta', precioUsd: 92000, color: '#0ea5e9' },
  { id: 32, categoria: 'lujo', marca: 'Chevrolet', modelo: 'Camaro SS', anio: 2024, motor: '6.2 V8', potenciaCv: 455, transmision: 'Automática 10v', combustible: 'Nafta', precioUsd: 98000, color: '#ca8a04' },
  { id: 31, categoria: 'lujo', marca: 'Ford', modelo: 'Mustang GT', anio: 2025, motor: '5.0 V8', potenciaCv: 480, transmision: 'Automática 10v', combustible: 'Nafta', precioUsd: 110000, color: '#1d4ed8' },
  { id: 30, categoria: 'lujo', marca: 'Land Rover', modelo: 'Defender 110', anio: 2025, motor: '3.0 6 cil. mild-hybrid', potenciaCv: 400, transmision: 'Automática 8v 4x4', combustible: 'Híbrido', precioUsd: 135000, color: '#166534' },
  { id: 27, categoria: 'lujo', marca: 'Porsche', modelo: 'Macan', anio: 2025, motor: '2.0 Turbo', potenciaCv: 265, transmision: 'PDK 7v AWD', combustible: 'Nafta', precioUsd: 150000, color: '#a16207' },
  { id: 28, categoria: 'lujo', marca: 'Porsche', modelo: '911 Carrera', anio: 2025, motor: '3.0 Bi-Turbo bóxer', potenciaCv: 385, transmision: 'PDK 8v', combustible: 'Nafta', precioUsd: 260000, color: '#a16207' },

  // ── Eléctricos e híbridos ──
  { id: 37, categoria: 'electricos', marca: 'BYD', modelo: 'Dolphin Mini', anio: 2025, motor: 'Eléctrico', potenciaCv: 75, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 25000, color: '#0d9488' },
  { id: 38, categoria: 'electricos', marca: 'BYD', modelo: 'Song Plus', anio: 2025, motor: '1.5 + eléctrico (PHEV)', potenciaCv: 197, transmision: 'Automática e-CVT', combustible: 'Híbrido', precioUsd: 44000, color: '#0d9488' },
  { id: 48, categoria: 'electricos', marca: 'BYD', modelo: 'Seal', anio: 2025, motor: 'Eléctrico', potenciaCv: 313, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 52000, color: '#0d9488' },
  { id: 47, categoria: 'electricos', marca: 'Tesla', modelo: 'Model 3', anio: 2025, motor: 'Eléctrico', potenciaCv: 283, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 58000, color: '#b91c1c' },
  { id: 49, categoria: 'electricos', marca: 'Hyundai', modelo: 'Ioniq 5', anio: 2025, motor: 'Eléctrico', potenciaCv: 217, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 62000, color: '#1e40af' },
  { id: 39, categoria: 'electricos', marca: 'Tesla', modelo: 'Model Y', anio: 2025, motor: 'Eléctrico', potenciaCv: 299, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 75000, color: '#b91c1c' },
  { id: 50, categoria: 'electricos', marca: 'Porsche', modelo: 'Taycan', anio: 2025, motor: 'Eléctrico', potenciaCv: 408, transmision: 'Automática 2v', combustible: 'Eléctrico', precioUsd: 150000, color: '#a16207' },
];

// ── Más modelos ──
const EXTRA: readonly Auto[] = [
  { id: 51, categoria: 'autos', marca: 'Fiat', modelo: 'Argo', anio: 2025, motor: '1.3 Firefly', potenciaCv: 99, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 18500, color: colorDe('Fiat') },
  { id: 52, categoria: 'autos', marca: 'Chevrolet', modelo: 'Cruze', anio: 2025, motor: '1.4 Turbo', potenciaCv: 153, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 31500, color: colorDe('Chevrolet') },
  { id: 53, categoria: 'autos', marca: 'Volkswagen', modelo: 'Golf GTI', anio: 2025, motor: '2.0 TSI', potenciaCv: 245, transmision: 'DSG 7v', combustible: 'Nafta', precioUsd: 58000, color: colorDe('Volkswagen') },
  { id: 54, categoria: 'autos', marca: 'Honda', modelo: 'Civic', anio: 2025, motor: '1.5 Turbo', potenciaCv: 182, transmision: 'CVT', combustible: 'Nafta', precioUsd: 39000, color: colorDe('Honda') },
  { id: 55, categoria: 'autos', marca: 'Peugeot', modelo: '308', anio: 2025, motor: '1.6 THP', potenciaCv: 165, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 30000, color: colorDe('Peugeot') },
  { id: 56, categoria: 'autos', marca: 'Renault', modelo: 'Logan', anio: 2025, motor: '1.6 SCe', potenciaCv: 110, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 15500, color: colorDe('Renault') },
  { id: 57, categoria: 'autos', marca: 'Nissan', modelo: 'Versa', anio: 2025, motor: '1.6 16v', potenciaCv: 118, transmision: 'CVT', combustible: 'Nafta', precioUsd: 24500, color: colorDe('Nissan') },
  { id: 58, categoria: 'autos', marca: 'Hyundai', modelo: 'HB20', anio: 2025, motor: '1.0 Turbo', potenciaCv: 120, transmision: 'Manual 6v', combustible: 'Nafta', precioUsd: 19500, color: colorDe('Hyundai') },
  { id: 59, categoria: 'autos', marca: 'Suzuki', modelo: 'Swift', anio: 2025, motor: '1.2 mild-hybrid', potenciaCv: 82, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 20000, color: colorDe('Suzuki') },
  { id: 60, categoria: 'autos', marca: 'Fiat', modelo: 'Uno', anio: 2015, motor: '1.4 Evo', potenciaCv: 85, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 7000, color: colorDe('Fiat') },
  { id: 61, categoria: 'autos', marca: 'Ford', modelo: 'Fiesta Kinetic', anio: 2016, motor: '1.6 16v', potenciaCv: 120, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 8500, color: colorDe('Ford') },
  { id: 62, categoria: 'autos', marca: 'Ford', modelo: 'Focus', anio: 2018, motor: '2.0 Duratec', potenciaCv: 170, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 13500, color: colorDe('Ford') },
  { id: 63, categoria: 'autos', marca: 'Chevrolet', modelo: 'Corsa', anio: 2012, motor: '1.4', potenciaCv: 78, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 5500, color: colorDe('Chevrolet') },
  { id: 64, categoria: 'autos', marca: 'Renault', modelo: 'Clio Mio', anio: 2016, motor: '1.2 16v', potenciaCv: 75, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 6200, color: colorDe('Renault') },
  { id: 65, categoria: 'autos', marca: 'Honda', modelo: 'Fit', anio: 2016, motor: '1.5 i-VTEC', potenciaCv: 116, transmision: 'CVT', combustible: 'Nafta', precioUsd: 12500, color: colorDe('Honda') },
  { id: 66, categoria: 'autos', marca: 'Mazda', modelo: 'Mazda3', anio: 2025, motor: '2.0 SkyActiv', potenciaCv: 155, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 35000, color: colorDe('Mazda') },
  { id: 67, categoria: 'autos', marca: 'Kia', modelo: 'Cerato', anio: 2025, motor: '2.0', potenciaCv: 150, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 33000, color: colorDe('Kia') },
  { id: 68, categoria: 'autos', marca: 'Toyota', modelo: 'Camry', anio: 2025, motor: '2.5 híbrido', potenciaCv: 211, transmision: 'CVT', combustible: 'Híbrido', precioUsd: 52000, color: colorDe('Toyota') },
  { id: 69, categoria: 'autos', marca: 'Peugeot', modelo: '207 Compact', anio: 2012, motor: '1.4', potenciaCv: 75, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 5800, color: colorDe('Peugeot') },
  { id: 70, categoria: 'autos', marca: 'Citroën', modelo: 'C4 Lounge', anio: 2016, motor: '1.6 THP', potenciaCv: 165, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 11500, color: colorDe('Citroën') },
  { id: 71, categoria: 'autos', marca: 'Honda', modelo: 'City', anio: 2025, motor: '1.5 i-VTEC', potenciaCv: 121, transmision: 'CVT', combustible: 'Nafta', precioUsd: 27500, color: colorDe('Honda') },
  { id: 72, categoria: 'autos', marca: 'Hyundai', modelo: 'Elantra', anio: 2025, motor: '2.0', potenciaCv: 156, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 30000, color: colorDe('Hyundai') },
  { id: 73, categoria: 'autos', marca: 'Volkswagen', modelo: 'Up!', anio: 2020, motor: '1.0 MPI', potenciaCv: 75, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 11500, color: colorDe('Volkswagen') },
  { id: 80, categoria: 'suv', marca: 'Toyota', modelo: 'Corolla Cross', anio: 2025, motor: '2.0', potenciaCv: 170, transmision: 'CVT', combustible: 'Nafta', precioUsd: 38000, color: colorDe('Toyota') },
  { id: 81, categoria: 'suv', marca: 'Toyota', modelo: 'RAV4', anio: 2025, motor: '2.5 híbrido', potenciaCv: 222, transmision: 'CVT AWD', combustible: 'Híbrido', precioUsd: 56000, color: colorDe('Toyota') },
  { id: 82, categoria: 'suv', marca: 'Honda', modelo: 'CR-V', anio: 2025, motor: '1.5 Turbo', potenciaCv: 193, transmision: 'CVT AWD', combustible: 'Nafta', precioUsd: 55000, color: colorDe('Honda') },
  { id: 83, categoria: 'suv', marca: 'Jeep', modelo: 'Compass', anio: 2025, motor: '1.3 Turbo', potenciaCv: 185, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 43000, color: colorDe('Jeep') },
  { id: 84, categoria: 'suv', marca: 'Ford', modelo: 'Territory', anio: 2025, motor: '1.5 Turbo', potenciaCv: 143, transmision: 'CVT', combustible: 'Nafta', precioUsd: 39500, color: colorDe('Ford') },
  { id: 85, categoria: 'suv', marca: 'Ford', modelo: 'Bronco Sport', anio: 2025, motor: '2.0 EcoBoost', potenciaCv: 245, transmision: 'Automática 8v AWD', combustible: 'Nafta', precioUsd: 58000, color: colorDe('Ford') },
  { id: 86, categoria: 'suv', marca: 'Ford', modelo: 'EcoSport', anio: 2018, motor: '2.0 Duratec', potenciaCv: 147, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 18000, color: colorDe('Ford') },
  { id: 87, categoria: 'suv', marca: 'Citroën', modelo: 'C4 Cactus', anio: 2025, motor: '1.6 THP', potenciaCv: 165, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 27500, color: colorDe('Citroën') },
  { id: 88, categoria: 'suv', marca: 'Citroën', modelo: 'C3 Aircross', anio: 2025, motor: '1.6 VTi', potenciaCv: 115, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 25000, color: colorDe('Citroën') },
  { id: 89, categoria: 'suv', marca: 'Peugeot', modelo: '3008', anio: 2025, motor: '1.6 THP', potenciaCv: 165, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 48000, color: colorDe('Peugeot') },
  { id: 90, categoria: 'suv', marca: 'Hyundai', modelo: 'Tucson', anio: 2025, motor: '2.0', potenciaCv: 156, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 38000, color: colorDe('Hyundai') },
  { id: 91, categoria: 'suv', marca: 'Hyundai', modelo: 'Creta', anio: 2025, motor: '1.6', potenciaCv: 123, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 29500, color: colorDe('Hyundai') },
  { id: 92, categoria: 'suv', marca: 'Kia', modelo: 'Sportage', anio: 2025, motor: '2.0', potenciaCv: 156, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 42000, color: colorDe('Kia') },
  { id: 93, categoria: 'suv', marca: 'Kia', modelo: 'Seltos', anio: 2025, motor: '1.6', potenciaCv: 123, transmision: 'CVT', combustible: 'Nafta', precioUsd: 32000, color: colorDe('Kia') },
  { id: 94, categoria: 'suv', marca: 'Suzuki', modelo: 'Vitara', anio: 2025, motor: '1.4 Turbo', potenciaCv: 140, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 33500, color: colorDe('Suzuki') },
  { id: 95, categoria: 'suv', marca: 'Suzuki', modelo: 'Jimny', anio: 2025, motor: '1.5', potenciaCv: 102, transmision: 'Manual 5v 4x4', combustible: 'Nafta', precioUsd: 36000, color: colorDe('Suzuki') },
  { id: 96, categoria: 'suv', marca: 'Volkswagen', modelo: 'T-Cross', anio: 2025, motor: '1.4 TSI', potenciaCv: 150, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 31000, color: colorDe('Volkswagen') },
  { id: 97, categoria: 'suv', marca: 'Volkswagen', modelo: 'Tiguan Allspace', anio: 2025, motor: '2.0 TSI', potenciaCv: 220, transmision: 'DSG 7v 4x4', combustible: 'Nafta', precioUsd: 62000, color: colorDe('Volkswagen') },
  { id: 98, categoria: 'suv', marca: 'Chevrolet', modelo: 'Equinox', anio: 2025, motor: '1.5 Turbo', potenciaCv: 170, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 45000, color: colorDe('Chevrolet') },
  { id: 99, categoria: 'suv', marca: 'Mitsubishi', modelo: 'Outlander', anio: 2025, motor: '2.4', potenciaCv: 167, transmision: 'CVT 4x4', combustible: 'Nafta', precioUsd: 45000, color: colorDe('Mitsubishi') },
  { id: 100, categoria: 'suv', marca: 'Mazda', modelo: 'CX-5', anio: 2025, motor: '2.5 SkyActiv', potenciaCv: 187, transmision: 'Automática 6v AWD', combustible: 'Nafta', precioUsd: 50000, color: colorDe('Mazda') },
  { id: 101, categoria: 'suv', marca: 'Toyota', modelo: 'Land Cruiser Prado', anio: 2025, motor: '2.8 TDI', potenciaCv: 204, transmision: 'Automática 6v 4x4', combustible: 'Diésel', precioUsd: 95000, color: colorDe('Toyota') },
  { id: 102, categoria: 'suv', marca: 'Jeep', modelo: 'Wrangler', anio: 2025, motor: '2.0 Turbo', potenciaCv: 272, transmision: 'Automática 8v 4x4', combustible: 'Nafta', precioUsd: 90000, color: colorDe('Jeep') },
  { id: 103, categoria: 'suv', marca: 'Jeep', modelo: 'Grand Cherokee', anio: 2025, motor: '3.6 V6', potenciaCv: 295, transmision: 'Automática 8v 4x4', combustible: 'Nafta', precioUsd: 105000, color: colorDe('Jeep') },
  { id: 104, categoria: 'suv', marca: 'Renault', modelo: 'Captur', anio: 2025, motor: '1.6 16v', potenciaCv: 115, transmision: 'CVT', combustible: 'Nafta', precioUsd: 27500, color: colorDe('Renault') },
  { id: 110, categoria: 'camionetas', marca: 'Renault', modelo: 'Alaskan', anio: 2025, motor: '2.3 dCi Bi-Turbo', potenciaCv: 190, transmision: 'Automática 7v 4x4', combustible: 'Diésel', precioUsd: 43000, color: colorDe('Renault') },
  { id: 111, categoria: 'camionetas', marca: 'Mitsubishi', modelo: 'L200', anio: 2025, motor: '2.4 Diésel', potenciaCv: 181, transmision: 'Automática 6v 4x4', combustible: 'Diésel', precioUsd: 46000, color: colorDe('Mitsubishi') },
  { id: 112, categoria: 'camionetas', marca: 'Ford', modelo: 'F-150', anio: 2025, motor: '3.5 V6 EcoBoost', potenciaCv: 400, transmision: 'Automática 10v 4x4', combustible: 'Nafta', precioUsd: 130000, color: colorDe('Ford') },
  { id: 113, categoria: 'camionetas', marca: 'Isuzu', modelo: 'D-Max', anio: 2025, motor: '3.0 Diésel', potenciaCv: 190, transmision: 'Automática 6v 4x4', combustible: 'Diésel', precioUsd: 41000, color: colorDe('Isuzu') },
  { id: 114, categoria: 'camionetas', marca: 'Great Wall', modelo: 'Poer', anio: 2025, motor: '2.0 Diésel', potenciaCv: 190, transmision: 'Automática 8v 4x4', combustible: 'Diésel', precioUsd: 40000, color: colorDe('Great Wall') },
  { id: 115, categoria: 'camionetas', marca: 'Peugeot', modelo: 'Landtrek', anio: 2025, motor: '1.9 Diésel', potenciaCv: 150, transmision: 'Manual 6v 4x4', combustible: 'Diésel', precioUsd: 38000, color: colorDe('Peugeot') },
  { id: 116, categoria: 'camionetas', marca: 'Ram', modelo: '700', anio: 2025, motor: '1.4 Fire', potenciaCv: 85, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 17500, color: colorDe('Ram') },
  { id: 117, categoria: 'camionetas', marca: 'Volkswagen', modelo: 'Saveiro', anio: 2025, motor: '1.6 MSI', potenciaCv: 110, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 18500, color: colorDe('Volkswagen') },
  { id: 118, categoria: 'camionetas', marca: 'Renault', modelo: 'Duster Oroch', anio: 2025, motor: '1.6 16v', potenciaCv: 115, transmision: 'Manual 5v', combustible: 'Nafta', precioUsd: 28000, color: colorDe('Renault') },
  { id: 119, categoria: 'camionetas', marca: 'Chevrolet', modelo: 'Montana', anio: 2025, motor: '1.2 Turbo', potenciaCv: 133, transmision: 'Automática 6v', combustible: 'Nafta', precioUsd: 25500, color: colorDe('Chevrolet') },
  { id: 120, categoria: 'camionetas', marca: 'Ford', modelo: 'Ranger Raptor', anio: 2025, motor: '3.0 V6 Bi-Turbo', potenciaCv: 397, transmision: 'Automática 10v 4x4', combustible: 'Nafta', precioUsd: 80000, color: colorDe('Ford') },
  { id: 121, categoria: 'camionetas', marca: 'Ram', modelo: 'Heavy Duty', anio: 2025, motor: '6.7 Cummins', potenciaCv: 370, transmision: 'Automática 6v 4x4', combustible: 'Diésel', precioUsd: 120000, color: colorDe('Ram') },
  { id: 122, categoria: 'camionetas', marca: 'Chevrolet', modelo: 'Silverado', anio: 2025, motor: '5.3 V8', potenciaCv: 355, transmision: 'Automática 10v 4x4', combustible: 'Nafta', precioUsd: 105000, color: colorDe('Chevrolet') },
  { id: 130, categoria: 'lujo', marca: 'BMW', modelo: 'Serie 3', anio: 2025, motor: '2.0 Turbo', potenciaCv: 184, transmision: 'Automática 8v', combustible: 'Nafta', precioUsd: 62000, color: colorDe('BMW') },
  { id: 131, categoria: 'lujo', marca: 'BMW', modelo: 'M3', anio: 2025, motor: '3.0 Bi-Turbo', potenciaCv: 510, transmision: 'Automática 8v', combustible: 'Nafta', precioUsd: 140000, color: colorDe('BMW') },
  { id: 132, categoria: 'lujo', marca: 'BMW', modelo: 'X1', anio: 2025, motor: '1.5 Turbo', potenciaCv: 136, transmision: 'Automática 7v', combustible: 'Nafta', precioUsd: 56000, color: colorDe('BMW') },
  { id: 133, categoria: 'lujo', marca: 'BMW', modelo: 'X5', anio: 2025, motor: '3.0 Turbo', potenciaCv: 340, transmision: 'Automática 8v AWD', combustible: 'Nafta', precioUsd: 125000, color: colorDe('BMW') },
  { id: 134, categoria: 'lujo', marca: 'BMW', modelo: 'Serie 5', anio: 2025, motor: '2.0 Turbo', potenciaCv: 184, transmision: 'Automática 8v', combustible: 'Nafta', precioUsd: 85000, color: colorDe('BMW') },
  { id: 135, categoria: 'lujo', marca: 'Mercedes-Benz', modelo: 'Clase A', anio: 2025, motor: '1.3 Turbo', potenciaCv: 163, transmision: 'Automática 7v', combustible: 'Nafta', precioUsd: 58000, color: colorDe('Mercedes-Benz') },
  { id: 136, categoria: 'lujo', marca: 'Mercedes-Benz', modelo: 'GLA', anio: 2025, motor: '1.3 Turbo', potenciaCv: 163, transmision: 'Automática 7v', combustible: 'Nafta', precioUsd: 70000, color: colorDe('Mercedes-Benz') },
  { id: 137, categoria: 'lujo', marca: 'Mercedes-Benz', modelo: 'GLC', anio: 2025, motor: '2.0 Turbo', potenciaCv: 204, transmision: 'Automática 9v 4MATIC', combustible: 'Nafta', precioUsd: 95000, color: colorDe('Mercedes-Benz') },
  { id: 138, categoria: 'lujo', marca: 'Mercedes-AMG', modelo: 'GT', anio: 2025, motor: '4.0 V8 Bi-Turbo', potenciaCv: 585, transmision: 'Automática 9v', combustible: 'Nafta', precioUsd: 220000, color: colorDe('Mercedes-AMG') },
  { id: 139, categoria: 'lujo', marca: 'Mercedes-Benz', modelo: 'Clase G', anio: 2025, motor: '4.0 V8 Bi-Turbo', potenciaCv: 585, transmision: 'Automática 9v 4x4', combustible: 'Nafta', precioUsd: 340000, color: colorDe('Mercedes-Benz') },
  { id: 140, categoria: 'lujo', marca: 'Audi', modelo: 'A4', anio: 2025, motor: '2.0 TFSI', potenciaCv: 190, transmision: 'S tronic 7v', combustible: 'Nafta', precioUsd: 68000, color: colorDe('Audi') },
  { id: 141, categoria: 'lujo', marca: 'Audi', modelo: 'Q3', anio: 2025, motor: '1.4 TFSI', potenciaCv: 150, transmision: 'S tronic 7v', combustible: 'Nafta', precioUsd: 58000, color: colorDe('Audi') },
  { id: 142, categoria: 'lujo', marca: 'Audi', modelo: 'Q5', anio: 2025, motor: '2.0 TFSI', potenciaCv: 265, transmision: 'S tronic 7v quattro', combustible: 'Nafta', precioUsd: 90000, color: colorDe('Audi') },
  { id: 143, categoria: 'lujo', marca: 'Audi', modelo: 'R8', anio: 2023, motor: '5.2 V10', potenciaCv: 570, transmision: 'S tronic 7v quattro', combustible: 'Nafta', precioUsd: 230000, color: colorDe('Audi') },
  { id: 144, categoria: 'lujo', marca: 'Audi', modelo: 'RS 3', anio: 2025, motor: '2.5 TFSI', potenciaCv: 400, transmision: 'S tronic 7v quattro', combustible: 'Nafta', precioUsd: 115000, color: colorDe('Audi') },
  { id: 145, categoria: 'lujo', marca: 'Volvo', modelo: 'XC40', anio: 2025, motor: '2.0 Turbo', potenciaCv: 197, transmision: 'Automática 8v', combustible: 'Nafta', precioUsd: 65000, color: colorDe('Volvo') },
  { id: 146, categoria: 'lujo', marca: 'Jaguar', modelo: 'F-Type', anio: 2024, motor: '5.0 V8 Supercharged', potenciaCv: 575, transmision: 'Automática 8v', combustible: 'Nafta', precioUsd: 190000, color: colorDe('Jaguar') },
  { id: 147, categoria: 'lujo', marca: 'Land Rover', modelo: 'Range Rover Evoque', anio: 2025, motor: '2.0 Turbo', potenciaCv: 249, transmision: 'Automática 9v AWD', combustible: 'Nafta', precioUsd: 105000, color: colorDe('Land Rover') },
  { id: 148, categoria: 'lujo', marca: 'Land Rover', modelo: 'Range Rover', anio: 2025, motor: '3.0 6 cil. mild-hybrid', potenciaCv: 400, transmision: 'Automática 8v 4x4', combustible: 'Híbrido', precioUsd: 270000, color: colorDe('Land Rover') },
  { id: 149, categoria: 'lujo', marca: 'Lexus', modelo: 'RX', anio: 2025, motor: '2.5 híbrido', potenciaCv: 246, transmision: 'CVT AWD', combustible: 'Híbrido', precioUsd: 120000, color: colorDe('Lexus') },
  { id: 150, categoria: 'lujo', marca: 'Maserati', modelo: 'Ghibli', anio: 2023, motor: '3.0 V6 Bi-Turbo', potenciaCv: 430, transmision: 'Automática 8v', combustible: 'Nafta', precioUsd: 190000, color: colorDe('Maserati') },
  { id: 151, categoria: 'lujo', marca: 'Ferrari', modelo: 'Roma', anio: 2025, motor: '3.9 V8 Bi-Turbo', potenciaCv: 620, transmision: 'DCT 8v', combustible: 'Nafta', precioUsd: 330000, color: colorDe('Ferrari') },
  { id: 152, categoria: 'lujo', marca: 'Lamborghini', modelo: 'Huracán', anio: 2024, motor: '5.2 V10', potenciaCv: 640, transmision: 'DCT 7v', combustible: 'Nafta', precioUsd: 400000, color: colorDe('Lamborghini') },
  { id: 153, categoria: 'lujo', marca: 'McLaren', modelo: '720S', anio: 2023, motor: '4.0 V8 Bi-Turbo', potenciaCv: 720, transmision: 'DCT 7v', combustible: 'Nafta', precioUsd: 350000, color: colorDe('McLaren') },
  { id: 154, categoria: 'lujo', marca: 'Bentley', modelo: 'Continental GT', anio: 2025, motor: '4.0 V8 Bi-Turbo', potenciaCv: 550, transmision: 'Automática 8v AWD', combustible: 'Nafta', precioUsd: 380000, color: colorDe('Bentley') },
  { id: 155, categoria: 'lujo', marca: 'Dodge', modelo: 'Challenger', anio: 2023, motor: '6.4 V8 HEMI', potenciaCv: 485, transmision: 'Automática 8v', combustible: 'Nafta', precioUsd: 85000, color: colorDe('Dodge') },
  { id: 156, categoria: 'lujo', marca: 'Chevrolet', modelo: 'Corvette', anio: 2025, motor: '6.2 V8', potenciaCv: 495, transmision: 'DCT 8v', combustible: 'Nafta', precioUsd: 200000, color: colorDe('Chevrolet') },
  { id: 157, categoria: 'lujo', marca: 'Nissan', modelo: 'GT-R', anio: 2024, motor: '3.8 V6 Bi-Turbo', potenciaCv: 570, transmision: 'DCT 6v AWD', combustible: 'Nafta', precioUsd: 160000, color: colorDe('Nissan') },
  { id: 158, categoria: 'lujo', marca: 'Toyota', modelo: 'GR Supra', anio: 2025, motor: '3.0 6 cil. Turbo', potenciaCv: 387, transmision: 'Automática 8v', combustible: 'Nafta', precioUsd: 95000, color: colorDe('Toyota') },
  { id: 159, categoria: 'lujo', marca: 'Porsche', modelo: 'Cayenne', anio: 2025, motor: '3.0 V6 Turbo', potenciaCv: 353, transmision: 'Automática 8v AWD', combustible: 'Nafta', precioUsd: 160000, color: colorDe('Porsche') },
  { id: 160, categoria: 'lujo', marca: 'Rolls-Royce', modelo: 'Ghost', anio: 2025, motor: '6.75 V12 Bi-Turbo', potenciaCv: 571, transmision: 'Automática 8v AWD', combustible: 'Nafta', precioUsd: 450000, color: colorDe('Rolls-Royce') },
  { id: 170, categoria: 'electricos', marca: 'Renault', modelo: 'Kwid E-Tech', anio: 2025, motor: 'Eléctrico', potenciaCv: 65, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 25000, color: colorDe('Renault') },
  { id: 171, categoria: 'electricos', marca: 'BYD', modelo: 'Yuan Plus', anio: 2025, motor: 'Eléctrico', potenciaCv: 204, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 38000, color: colorDe('BYD') },
  { id: 172, categoria: 'electricos', marca: 'BYD', modelo: 'Han', anio: 2025, motor: 'Eléctrico', potenciaCv: 517, transmision: 'Automática AWD', combustible: 'Eléctrico', precioUsd: 70000, color: colorDe('BYD') },
  { id: 173, categoria: 'electricos', marca: 'BYD', modelo: 'Shark', anio: 2025, motor: '1.5 Turbo + eléctrico (PHEV)', potenciaCv: 435, transmision: 'Automática AWD', combustible: 'Híbrido', precioUsd: 58000, color: colorDe('BYD') },
  { id: 174, categoria: 'electricos', marca: 'Tesla', modelo: 'Model S', anio: 2025, motor: 'Eléctrico', potenciaCv: 1020, transmision: 'Automática AWD', combustible: 'Eléctrico', precioUsd: 125000, color: colorDe('Tesla') },
  { id: 175, categoria: 'electricos', marca: 'Tesla', modelo: 'Model X', anio: 2025, motor: 'Eléctrico', potenciaCv: 670, transmision: 'Automática AWD', combustible: 'Eléctrico', precioUsd: 110000, color: colorDe('Tesla') },
  { id: 176, categoria: 'electricos', marca: 'Tesla', modelo: 'Cybertruck', anio: 2025, motor: 'Eléctrico', potenciaCv: 845, transmision: 'Automática AWD', combustible: 'Eléctrico', precioUsd: 130000, color: colorDe('Tesla') },
  { id: 177, categoria: 'electricos', marca: 'Hyundai', modelo: 'Kona Eléctrico', anio: 2025, motor: 'Eléctrico', potenciaCv: 204, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 48000, color: colorDe('Hyundai') },
  { id: 178, categoria: 'electricos', marca: 'Kia', modelo: 'EV6', anio: 2025, motor: 'Eléctrico', potenciaCv: 229, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 62000, color: colorDe('Kia') },
  { id: 179, categoria: 'electricos', marca: 'Nissan', modelo: 'Leaf', anio: 2025, motor: 'Eléctrico', potenciaCv: 150, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 38000, color: colorDe('Nissan') },
  { id: 180, categoria: 'electricos', marca: 'Chevrolet', modelo: 'Bolt EV', anio: 2023, motor: 'Eléctrico', potenciaCv: 200, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 36000, color: colorDe('Chevrolet') },
  { id: 181, categoria: 'electricos', marca: 'Toyota', modelo: 'Prius', anio: 2025, motor: '1.8 híbrido', potenciaCv: 122, transmision: 'CVT', combustible: 'Híbrido', precioUsd: 42000, color: colorDe('Toyota') },
  { id: 182, categoria: 'electricos', marca: 'Polestar', modelo: '2', anio: 2025, motor: 'Eléctrico', potenciaCv: 408, transmision: 'Automática AWD', combustible: 'Eléctrico', precioUsd: 65000, color: colorDe('Polestar') },
  { id: 183, categoria: 'electricos', marca: 'Mercedes-Benz', modelo: 'EQS', anio: 2025, motor: 'Eléctrico', potenciaCv: 516, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 190000, color: colorDe('Mercedes-Benz') },
  { id: 184, categoria: 'electricos', marca: 'BMW', modelo: 'iX', anio: 2025, motor: 'Eléctrico', potenciaCv: 523, transmision: 'Automática AWD', combustible: 'Eléctrico', precioUsd: 150000, color: colorDe('BMW') },
  { id: 185, categoria: 'electricos', marca: 'Audi', modelo: 'e-tron GT', anio: 2025, motor: 'Eléctrico', potenciaCv: 530, transmision: 'Automática AWD', combustible: 'Eléctrico', precioUsd: 190000, color: colorDe('Audi') },
  { id: 186, categoria: 'electricos', marca: 'Volvo', modelo: 'EX30', anio: 2025, motor: 'Eléctrico', potenciaCv: 272, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 50000, color: colorDe('Volvo') },
  { id: 187, categoria: 'electricos', marca: 'Ford', modelo: 'Mustang Mach-E', anio: 2025, motor: 'Eléctrico', potenciaCv: 294, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 70000, color: colorDe('Ford') },
  { id: 188, categoria: 'electricos', marca: 'Renault', modelo: 'Zoe', anio: 2022, motor: 'Eléctrico', potenciaCv: 108, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 28000, color: colorDe('Renault') },
  { id: 189, categoria: 'electricos', marca: 'Toyota', modelo: 'bZ4X', anio: 2025, motor: 'Eléctrico', potenciaCv: 215, transmision: 'Automática', combustible: 'Eléctrico', precioUsd: 58000, color: colorDe('Toyota') },
];

export const AUTOS: readonly Auto[] = [...BASE, ...EXTRA];

export function autosDe(categoria: CategoriaId | 'todos'): readonly Auto[] {
  return categoria === 'todos' ? AUTOS : AUTOS.filter((a) => a.categoria === categoria);
}
