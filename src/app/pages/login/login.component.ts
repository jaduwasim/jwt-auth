import { Component, inject } from '@angular/core';
import { Loign } from '../../model/login';
import { LoginServiceService } from '../../services/login-service.service';
import { APIRespone } from '../../model/api_respone';
import {  Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginObj : Loign = new Loign();
  loginService = inject(LoginServiceService)

  constructor(private route : Router){}

  login(){
    // alert('login is called')
    // debugger;
    this.loginService.loginService(this.loginObj).subscribe((res:APIRespone)=>{
      if (res.result){
        alert('Login Success')
        // alert(res.data.token)
        localStorage.setItem("Token", res.data.token );
        this.route.navigateByUrl('/dashboard')
      }
    })
  }

}
