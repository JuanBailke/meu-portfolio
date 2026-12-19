import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

export type Tema = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'portfolio-theme';

  readonly tema = signal<Tema>(this.resolverTemaInicial());

  constructor() {
    effect(() => {
      const atual = this.tema();
      this.document.documentElement.setAttribute('data-theme', atual);

      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem(this.storageKey, atual);
      }
    });
  }

  alternarTema(): void {
    this.tema.update((atual) => (atual === 'dark' ? 'light' : 'dark'));
  }

  private resolverTemaInicial(): Tema {
    if (!isPlatformBrowser(this.platformId)) {
      return 'dark'; // fallback durante SSG/SSR
    }

    const salvo = localStorage.getItem(this.storageKey);
    if (salvo === 'light' || salvo === 'dark') {
      return salvo;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }
}