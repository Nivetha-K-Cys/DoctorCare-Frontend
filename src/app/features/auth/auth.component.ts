import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageState } from '../../core/page-state';
import { Output, EventEmitter } from '@angular/core';
import { AuthService } from './auth.service';
import { AuthResponse } from './auth.model';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent extends PageState {

  service = inject(AuthService);

  @Output() signedIn = new EventEmitter<AuthResponse>();

  auth: any = {};

  register = false;

  login() {
    this.run(async () => {
      const user = await this.service.login(
        this.register,
        this.auth
      );

      sessionStorage.setItem('user', JSON.stringify(user));

      this.signedIn.emit(user);
    });
  }
}