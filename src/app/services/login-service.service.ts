import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Loign } from '../model/login';
import { Observable } from 'rxjs';
import { APIRespone } from '../model/api_respone';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class LoginServiceService {

  constructor(private http : HttpClient) { }

  loginService(data:Loign):Observable<APIRespone>{
    return this.http.post<APIRespone>(environment.API_URL + "Login", data)
  }

}
