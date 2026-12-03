import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface DestaqueProjeto {
  titulo: string;
  resumo: string;
  stack: string[];
  repoUrl: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})

export class Home {
  protected readonly nome = signal('Juan Bailke');
  protected readonly cargo = signal('Desenvolvedor Java e Angular');
  protected readonly resumo = signal(
    'Construo aplicações web responsivas e APIs bem estruturadas, unindo frontend em Angular e backend em Java.'
  );

  protected readonly highlights = signal<string[]>([
    'Java & Spring Boot',
    'Angular & TypeScript',
    'APIs Rest & GitHub',
    'Docker & PostgreSQL',
    'Cloud & DevOps',
  ]);

  protected readonly projetosDestaque = signal<DestaqueProjeto[]>([
    {
      titulo: 'Meu Gestor (API Backend)',
      resumo: 'Um projeto pessoal de gestão de tempo para salvar links uteis de cursos, vagas e tarefas. Para controle e priorização de necessidades.',
      stack: ['Java', 'Spring Boot', 'PostgreSQL', 'JPA', 'Hibernate', 'Spring Security', 'OAuth2', 'Swagger'],
      repoUrl: 'https://github.com/JuanBailke/Meu-Gestor',
    },
    {
      titulo: 'Car Town Clone - TCC',
      resumo: 'Clone do jogo CarTown para apresentação do meu TCC.',
      stack: ['C#', 'Unity'],
      repoUrl: 'https://github.com/JuanBailke/CarTown-Clone'
    },
    {
      titulo: 'Portfólio Pessoal',
      resumo: 'Projeto de portfólio pessoal, utilizando integrações com Angular e Spring Boot.',
      stack: ['Angular', 'TypeScript'],
      repoUrl: 'https://github.com/JuanBailke/meu-portfolio'
    }
  ]);
}
