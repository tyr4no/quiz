import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { Header } from './pages/components/header/header';
import { LoadingService } from './core/http/loading.service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, ProgressBarModule, Header],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly loadingService = inject(LoadingService);

  protected readonly title = signal('quiz');

  readonly isLoading = computed(() => this.loadingService.pendingCount() > 0);
}
