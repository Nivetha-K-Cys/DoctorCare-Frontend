import { Injectable, inject } from '@angular/core';
import { ApiService } from '../../core/api.service';
import { AuthResponse } from './auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  api = inject(ApiService);

  login(register: boolean, body: any): Promise<AuthResponse> {

    return this.api.request(
      'POST',
      'auth/' + (register ? 'register' : 'login'),
      body
    );

  }
}