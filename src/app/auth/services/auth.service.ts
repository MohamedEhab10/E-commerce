import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLogged = signal<boolean>(false);
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject (Router);
  signOut():void{
    localStorage.removeItem('freshToken');
    this.isLogged.set(false);
    console.log(this.isLogged);

    this.router.navigate(['./login']);
  }
  signUp(data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl + `/api/v1/auth/signup` , data)
  }
  signIn(data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl + `/api/v1/auth/signin` , data)
  }
  forgetPassword(data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl + `/api/v1/auth/forgotPasswords`, data)
  }
  verifyCode(data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl + `/api/v1/auth/verifyResetCode`, data)
  }
  resetPassword(data:object):Observable<any>{
    return this.httpClient.put(environment.baseUrl + `/api/v1/auth/resetPassword`, data)
  }
}
