import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardModule } from 'primeng/card';
import { User } from '../../../core/users/users.service';

@Component({
  selector: 'app-user-card',
  imports: [CardModule, RouterLink],
  templateUrl: './user-card.html',
  styleUrl: './user-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserCard {
  readonly user = input.required<User>();

  readonly fullName = computed(() => `${this.user().first_name} ${this.user().last_name}`);
}
