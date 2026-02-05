import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserListComponent } from './components/user-list/user-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, UserListComponent],
  template: `
    <app-user-list/>
  `,
  styles: []
})
export class AppComponent {
  title = 'angular-user-management';
}
