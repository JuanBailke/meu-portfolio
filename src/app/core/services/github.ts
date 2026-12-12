import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface GithubRepository {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    homepage: string | null;
    language: string | null;
    topics: string[];
    fork: boolean;
    updated_at: string;
}

export interface ProjetoPortifolio {
    id: string;
    nome: string;
    resumo: string;
    stack: string[];
    categoria: 'Java' | 'Angular' | 'Full Stack';
    repoUrl: string;
    demoUrl?: string;
}

@Injectable({
    providedIn: 'root',
})
export class GithubService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = `${environment.apiBaseUrl}/api/projetos`;

    listarProjetos(usuario = 'JuanBailke'): Observable<ProjetoPortifolio[]> {
        return this.http.get<ProjetoPortifolio[]>(this.apiUrl, {
            params: { usuario },
        });
    }
}