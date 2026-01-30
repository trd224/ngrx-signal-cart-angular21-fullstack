import { inject, Injectable } from '@angular/core';
import { IUser } from '../models/user.interface';
import { API_URL } from '../app.config';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class RegisterService {

  private readonly baseApiUrl = inject(API_URL);
  private readonly http = inject(HttpClient);

  register(request: IUser){
    const url = `${this.baseApiUrl}/user/signup`;
    return this.http.post(url, request);
  }
}
