import { Component, computed, signal } from '@angular/core';

export interface ConhecimentoItem {
  nome: string;
  area: 'Backend' | 'Frontend' | 'Ferramentas' | 'DevOps e Nuvem' | 'Dados' | 'Testes e Qualidade';
  nivel: 'Base sólida' | 'Em evolução' | 'Prática contínua';
  descricao: string;
}

type FiltroArea = 'Todos' | 'Backend' | 'Frontend' | 'Ferramentas' | 'DevOps e Nuvem' | 'Dados' | 'Testes e Qualidade';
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
    'DevOps e Nuvem',
    'Dados',
    'Testes e Qualidade',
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
      nome: 'JWT/OAuth2 & Spring Security',
      area: 'Backend',
      nivel: 'Em evolução',
      descricao: 'Autenticação, autorização e proteção de endpoints.',
    },
    {
      nome: 'Angular & TypeScript',
      area: 'Frontend',
      nivel: 'Em evolução',
      descricao: 'Componentes, rotas, signals, formulários e interfaces responsivas.',
    },
    {
      nome: 'MySQL & PostgreSQL',
      area: 'Dados',
      nivel: 'Prática contínua',
      descricao: 'Modelagem de dados, consultas SQL e integração com aplicações.',
    },
    {
      nome: 'Git & GitHub',
      area: 'DevOps e Nuvem',
      nivel: 'Prática contínua',
      descricao: 'Versionamento, histórico de commits e publicação de repositórios.',
    },
    {
      nome: 'Azure (AZ-900)',
      area: 'DevOps e Nuvem',
      nivel: 'Em evolução',
      descricao: 'Serviços em nuvem, gerenciamento de recursos e segurança.',
    },
    {
      nome: 'AWS',
      area: 'DevOps e Nuvem',
      nivel: 'Em evolução',
      descricao: 'Serviços em nuvem, gerenciamento de recursos e segurança.',
    },
    {
      nome: 'JUnit & Mockito',
      area: 'Testes e Qualidade',
      nivel: 'Em evolução',
      descricao: 'Testes unitários, mocks e validação de comportamento.',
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
      nivel: 'Em evolução',
      descricao: 'Layouts adaptáveis para celular, grid/flexbox e acessibilidade básica.',
    },
    {
      nome: 'Docker & Docker Compose',
      area: 'DevOps e Nuvem',
      nivel: 'Prática contínua',
      descricao: 'Criação de containers, imagens e orquestração de serviços.',
    },
    {
      nome: 'Postman & Insomnia',
      area: 'Ferramentas',
      nivel: 'Prática contínua',
      descricao: 'Testes de APIs REST, envio de requisições e análise de respostas.',
    },
    {
      nome: 'NoSQL & MongoDB',
      area: 'Dados',
      nivel: 'Base sólida',
      descricao: 'Modelagem de dados não relacionais, consultas e integração com aplicações.',
    },
    {
      nome: 'C# & Unity',
      area: 'Backend',
      nivel: 'Em evolução',
      descricao: 'Desenvolvimento de jogos, scripts e lógica de programação.',
    },
    {
      nome: 'Testes unitários e Integração',
      area: 'Testes e Qualidade',
      nivel: 'Em evolução',
      descricao: 'Garantia de qualidade, validação de funcionalidades e cobertura de código.',
    },
    {
      nome: 'Swagger & OpenAPI',
      area: 'Testes e Qualidade',
      nivel: 'Em evolução',
      descricao: 'Documentação de APIs REST, testes e integração.',
    },
    {
      nome: 'SCRUM & Kanban',
      area: 'Ferramentas',
      nivel: 'Base sólida',
      descricao: 'Metodologias ágeis, planejamento de sprints e gestão de tarefas.',
    },
    {
      nome: 'Jira & ServiceNow',
      area: 'Ferramentas',
      nivel: 'Base sólida',
      descricao: 'Gerenciamento de projetos, acompanhamento de tarefas e registro de incidentes.',
    },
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
