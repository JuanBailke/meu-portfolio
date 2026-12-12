import { Component, computed, inject, PLATFORM_ID, signal } from '@angular/core';
import { GithubService, ProjetoPortifolio } from '../../core/services/github';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, finalize, of } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

export interface ProjetoItem {
  id: string;
  nome: string;
  resumo: string;
  stack: string[];
  categoria: 'Java' | 'Angular' | 'Full Stack';
  repoUrl: string;
  demoUrl?: string;
  destaque?: boolean;
}

type FiltroCategoria = 'Todos' | 'Java' | 'Angular' | 'Full Stack';

@Component({
  imports: [],
  selector: 'app-projetos',
  styleUrl: './projetos.scss',
  templateUrl: './projetos.html',
})
export class Projetos {
  private readonly githubService = inject(GithubService);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly categorias: FiltroCategoria[] = ['Todos', 'Java', 'Angular', 'Full Stack'];

  protected readonly filtroSelecionado = signal<FiltroCategoria>('Todos');

  protected readonly carregando = signal(true);
  protected readonly erroCarregamento = signal(false);

  protected readonly projetos = toSignal(
    !isPlatformBrowser(this.platformId)
      ? of<ProjetoPortifolio[]>([])
      : this.githubService.listarProjetos().pipe(
        catchError(() => {
          this.erroCarregamento.set(true);
          return of<ProjetoPortifolio[]>([]);
        }),
        finalize(() => this.carregando.set(false))
      ),
    { initialValue: [] }
  );

  protected readonly projetosFiltrados = computed(() => {
    const filtro = this.filtroSelecionado();
    const lista = this.projetos();
    if (filtro === 'Todos') {
      return lista;
    }
    return lista.filter((item) => item.categoria === filtro);
  });

  protected selecionarFiltro(categoria: FiltroCategoria): void {
    this.filtroSelecionado.set(categoria);
  }
}
