import { Component, computed, signal } from '@angular/core';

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
  protected readonly categorias: FiltroCategoria[] = ['Todos', 'Java', 'Angular', 'Full Stack'];

  protected readonly filtroSelecionado = signal<FiltroCategoria>('Todos');

  protected readonly projetos = signal<ProjetoItem[]>([
    {
      id: 'meu-portfolio',
      nome: 'Meu Portfólio (Angular + SSR/SSG)',
      resumo:
        'Site pessoal mobile-first para apresentar projetos e conhecimentos, com acesso rápido via QR Code no LinkedIn.',
      stack: ['Angular', 'TypeScript', 'SCSS'],
      categoria: 'Angular',
      repoUrl: 'https://github.com/JuanBailke/meu-portfolio',
      destaque: true,
    },
    /*
    {
      id: 'api-projetos-java',
      nome: 'API de Portfólio & GitHub',
      resumo:
        'Serviço backend em Java / Spring Boot planejado para integrar dados do GitHub e funcionalidades futuras.',
      stack: ['Java', 'Spring Boot', 'REST API'],
      categoria: 'Java',
      repoUrl: 'https://github.com/JuanBailke',
    },*/
    {
      id: 'meu-gestor',
      nome: 'Meu Gestor (API Backend)',
      resumo:
        'Uma API RESTful desenvolvida em Java e Spring Boot para gestão inteligente de links, artigos e cursos, focada em resolver o problema de "acumulação de abas" e procrastinação.',
      stack: ['Java', 'Spring Boot', 'OAuth2', 'JWT', 'REST API', 'JPA', 'PostgreSQL'],
      categoria: 'Java',
      repoUrl: 'https://github.com/JuanBailke/meu-gestor',
    }
  ]);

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
