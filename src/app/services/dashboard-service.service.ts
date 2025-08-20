import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { APIRespone } from '../model/api_respone';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class DashboardServiceService {

  constructor(private http:HttpClient) { }

  getAllUsers():Observable<APIRespone>{
    return this.http.get<APIRespone>(environment.API_URL + "GetAllUsers")
  }
}
