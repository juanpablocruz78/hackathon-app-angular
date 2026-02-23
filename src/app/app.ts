import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSpinner } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatCheckboxModule,
    MatCardModule,
    MatIconModule,
    MatSpinner,
    MatSelectModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  form!: FormGroup;
  repos: GithubRepo[] = [];
  selectedRepos: GithubRepo[] = [];

  hoy = new Date();

  minFecha = new Date(this.hoy.getFullYear() - 30, this.hoy.getMonth(), this.hoy.getDate());

  maxFecha = this.hoy;
  loading = false;
  errorGithub = false;

  readonly correoEvaluador = 'cujp78@gmail.com';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    this.form = this.fb.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      ci: ['', Validators.required],
      expedicion: ['', Validators.required],
      celular: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
      direccion: ['', Validators.required],
      github: ['', Validators.required],
      nacimiento: ['', Validators.required],
    });
  }

  buscarRepos() {
    const user = this.form.value.github;

    if (!user) return;

    this.loading = true;
    this.errorGithub = false;
    this.repos = [];
    this.selectedRepos = [];

    this.http.get<any[]>(`https://api.github.com/users/${user}/repos`).subscribe({
      next: (data) => {
        this.repos = data.filter((r) => !r.private);
        this.loading = false;
      },
      error: () => {
        this.errorGithub = true;
        this.loading = false;
      },
    });
  }

  toggleRepo(repo: any) {
    if (this.selectedRepos.includes(repo)) {
      this.selectedRepos = this.selectedRepos.filter((r) => r !== repo);
    } else {
      if (this.selectedRepos.length >= 2) {
        alert('Solo puedes seleccionar máximo 2 repositorios');
        return;
      }
      this.selectedRepos.push(repo);
    }
  }

  enviar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.selectedRepos.length === 0) {
      alert('Debe seleccionar al menos 1 repositorio');
      return;
    }

    console.log('Formulario válido');

    const resumen = `
    Nombre: ${this.form.value.nombres} ${this.form.value.apellidos}
    CI: ${this.form.value.ci} ${this.form.value.expedicion}
    Celular: ${this.form.value.celular}
    Dirección: ${this.form.value.direccion}
    GitHub: ${this.form.value.github}
    Repositorios:
    ${this.selectedRepos.map((r) => r.html_url).join('\n')}
    `;

const gmailUrl =
  `https://mail.google.com/mail/?view=cm&fs=1&to=${this.correoEvaluador}` +
  `&su=${encodeURIComponent('Postulación Hackathon')}` +
  `&body=${encodeURIComponent(resumen)}`;

window.open(gmailUrl, '_blank');
  }
}
