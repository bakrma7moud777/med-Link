import { Component, OnInit } from '@angular/core';
import { DataserviceService } from '../dataservice.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit{
  drugs:any[]=[];

  constructor(private dataService: DataserviceService ) {} ;

  ngOnInit():void {
    this.drugs=this.dataService.getcart();
    console.log(this.drugs);
  }
  delete(){
    this.dataService.deletedrug();
  }

  
}
