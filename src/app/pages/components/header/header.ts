import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToolbarModule } from 'primeng/toolbar';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';
import { UserSearchService } from '../../../core/users/user-search.service';
@Component({
  selector: 'app-header',
  imports: [
    ReactiveFormsModule,
    ToolbarModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    ButtonModule,
    DialogModule,
  ],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly userSearch = inject(UserSearchService);

  readonly searchControl = new FormControl<string>('', { nonNullable: true });
  readonly noteVisible = signal(false);

  constructor() {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(250),
        map((value) => value.trim()),
        map((value) => {
          if (!value) return null;
          const numeric = Number(value);
          return Number.isInteger(numeric) && numeric > 0 ? numeric : null;
        }),
        distinctUntilChanged(),
        takeUntilDestroyed(),
      )
      .subscribe((id) => this.userSearch.setSearchId(id));
  }

  showNote(): void {
    this.noteVisible.set(true);
  }
}
