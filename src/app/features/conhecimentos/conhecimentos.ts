import { Component, computed, signal } from '@angular/core';

export interface ConhecimentoItem {
  nome: string;
  area: 'Backend' | 'Frontend' | 'Ferramentas';
  nivel: 'Base sólida' | 'Em evolução' | 'Prática contínua';
  descricao: string;
}

type FiltroArea = 'Todos' | 'Backend' | 'Frontend' | 'Ferramentas';
@Component({
  imports: [],
  selector: 'app-conhecimentos',
  styleUrl: './conhecimentos.scss',
  templateUrl: './conhecimentos.html',
})
export class Conhecimentos {
  protected readonly areas: FiltroArea[] = [
    'Todos',
    'Backend',
    'Frontend',
    'Ferramentas',
  ];

  protected readonly filtroArea = signal<FiltroArea>('Todos');

  protected readonly itens = signal<ConhecimentoItem[]>([
    {
      nome: 'Java & Spring Boot',
      area: 'Backend',
      nivel: 'Prática contínua',
      descricao: 'Construção de APIs REST, organização em camadas e integrações.',
    },
    {
      nome: 'JWT & Spring Security',
      area: 'Backend',
      nivel: 'Em evolução',
      descricao: 'Autenticação, autorização e proteção de endpoints.',
    },
    {
      nome: 'C# & Unity',
      area: 'Backend',
      nivel: 'Em evolução',
      descricao: 'Desenvolvimento de jogos, scripts e lógica de programação.',
    },
    {
      nome: 'Angular & TypeScript',
      area: 'Frontend',
      nivel: 'Em evolução',
      descricao: 'Componentes, rotas, signals, formulários e interfaces responsivas.',
    },
    {
      nome: 'JavaScript & Node.js',
      area: 'Backend',
      nivel: 'Em evolução',
      descricao: 'Manipulação do DOM, eventos, promises e fetch API.',
    },
    {
      nome: 'HTML5 & SCSS (Mobile-First)',
      area: 'Frontend',
      nivel: 'Base sólida',
      descricao: 'Layouts adaptáveis para celular, grid/flexbox e acessibilidade básica.',
    },
    {
      nome: 'Git & GitHub',
      area: 'Ferramentas',
      nivel: 'Prática contínua',
      descricao: 'Versionamento, histórico de commits e publicação de repositórios.',
    },
    {
      nome: 'Docker & Docker Compose',
      area: 'Ferramentas',
      nivel: 'Em evolução',
      descricao: 'Criação de containers, imagens e orquestração de serviços.',
    },
    {
      nome: 'Postman & Insomnia',
      area: 'Ferramentas',
      nivel: 'Base sólida',
      descricao: 'Testes de APIs REST, envio de requisições e análise de respostas.',
    },
    {
      nome: 'MySQL & PostgreSQL',
      area: 'Ferramentas',
      nivel: 'Prática contínua',
      descricao: 'Modelagem de dados, consultas SQL e integração com aplicações.',
    }
  ]);

  protected readonly itensFiltrados = computed(() => {
    const areaAtual = this.filtroArea();
    const lista = this.itens();
    if (areaAtual === 'Todos') {
      return lista;
    }
    return lista.filter((item) => item.area === areaAtual);
  });

  protected selecionarArea(area: FiltroArea): void {
    this.filtroArea.set(area);
  }
}
