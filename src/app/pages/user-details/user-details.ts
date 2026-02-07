import { AsyncPipe, Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map, switchMap } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { UsersService } from '../../core/users/users.service';

@Component({
  selector: 'app-user-details',
  imports: [AsyncPipe, ButtonModule, CardModule, MessageModule],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly usersService = inject(UsersService);
  private readonly location = inject(Location);

  readonly vm$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((id) =>
      this.usersService.getUserById(id).pipe(
        map((user) => ({
          id,
          user,
          fullName: user ? `${user.first_name} ${user.last_name}` : null,
        })),
      ),
    ),
  );

  goBack(): void {
    this.location.back();
  }
}
