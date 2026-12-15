import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly enlaces = [
    { nombre: 'GitHub', url: 'https://github.com/EmanuelBertorello' },
    { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/emanuel-bertorello' },
    { nombre: 'Portfolio', url: 'https://emanuelbertorello.github.io/EmanuelBertorelloPortfolio/' },
  ] as const;
}
