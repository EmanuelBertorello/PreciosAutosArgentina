import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AUTOS } from '../autos.data';
import { CREDITOS } from '../fotos.data';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-creditos',
  imports: [RouterLink, Footer],
  templateUrl: './creditos.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Creditos {
  protected readonly filas = AUTOS.filter((a) => CREDITOS[a.id]).map((a) => ({
    auto: `${a.marca} ${a.modelo}`,
    ...CREDITOS[a.id],
  }));
}
