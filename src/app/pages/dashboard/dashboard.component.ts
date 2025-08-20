import { Component, inject, OnInit } from '@angular/core';
import { DashboardServiceService } from '../../services/dashboard-service.service';
import { APIRespone } from '../../model/api_respone';
import { JsonPipe } from '@angular/common';
import { IUser } from '../../model/users';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [JsonPipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  // userList : any [] = [];
  userList : IUser[] = [];

  dashboardService = inject(DashboardServiceService);

  ngOnInit(): void {
    this.loadUser()
  }
  loadUser(){
    // debugger;
    this.dashboardService.getAllUsers().subscribe((res:APIRespone)=>{
      this.userList = res.data;
    })
  }


}
