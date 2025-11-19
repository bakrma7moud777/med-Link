import { Component,NgModule,OnInit } from '@angular/core';
import { DataserviceService } from '../dataservice.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './appointment.component.html',
  styleUrl: './appointment.component.css'
})
export class AppointmentComponent implements OnInit {

  appoints:any[]=[];

  constructor(private dataService: DataserviceService ) {} ;

  ngOnInit():void {
    this.appoints=this.dataService.getAppointment();
    console.log(this.appoints);
  }
}
