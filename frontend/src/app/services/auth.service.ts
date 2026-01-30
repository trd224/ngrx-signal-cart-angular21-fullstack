import { inject, Injectable } from '@angular/core';
import { LoginRequest, LoginResponse} from '../../app/models/auth.interface';
import { HttpClient } from '@angular/common/http';
import { API_URL } from '../app.config';



@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly http = inject(HttpClient);
  private readonly baseApiUrl = inject(API_URL)

  login(request: LoginRequest){
    const url = `${this.baseApiUrl}/user/login`;
    return this.http.post<LoginResponse>(url, request)
  }

  logout(){
    
  }

  
}
