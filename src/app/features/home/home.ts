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
  protected readonly cargo = signal('Desenvolvedor Backend Java | Spring Boot, Spring Security e APIs REST — Campinas/SP');
  protected readonly resumo = signal(
    'Formado em Análise e Desenvolvimento de Sistemas pelo IFSP (2024) e pós-graduando em Tecnologia Java na UTFPR. Construo APIs REST com Spring Boot, JPA/Hibernate e PostgreSQL, com autenticação JWT/OAuth2, testes com JUnit/Mockito e Docker. Venho de cinco anos de Service Desk na Kyndryl — sei o que um sistema precisa para ser fácil de suportar.'
  );

  protected readonly highlights = signal<string[]>([
    'Java & Spring Boot',
    'Angular & TypeScript',
    'JWT/OAuth2 & Spring Security',
    'SQL & NoSQL',
    'Java EE/EJB',
    'APIs Rest',
    'GitHub',
    'Docker',
    'Cloud',
    'DevOps',
  ]);

  protected readonly projetosDestaque = signal<DestaqueProjeto[]>([
    {
      titulo: 'Meu Gestor (API Backend)',
      resumo: 'Um projeto pessoal de gestão de tempo para salvar links uteis de cursos, vagas e tarefas. Para controle e priorização de necessidades.',
      stack: ['Java', 'Spring Boot', 'PostgreSQL', 'JPA', 'Hibernate', 'Spring Security', 'OAuth2', 'Swagger'],
      repoUrl: 'https://github.com/JuanBailke/Meu-Gestor',
    },
    {
      titulo: 'Controle Financeiro',
      resumo: 'Sistema para controle financeiro pessoal.',
      stack: ['Java', 'Spring Boot', 'PostgreSQL', 'JPA', 'Hibernate', 'Spring Security', 'JWT', 'Swagger'],
      repoUrl: 'https://github.com/JuanBailke/Controle-Financeiro'
    },
    {
      titulo: 'Portfólio Pessoal',
      resumo: 'Este site: Projeto de portfólio pessoal, utilizando integrações com Angular e Spring Boot.',
      stack: ['Angular', 'TypeScript'],
      repoUrl: 'https://github.com/JuanBailke/meu-portfolio'
    }
  ]);
}
