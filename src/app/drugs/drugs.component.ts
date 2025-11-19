import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataserviceService } from '../dataservice.service';
@Component({
  selector: 'app-drugs',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './drugs.component.html',
  styleUrl: './drugs.component.css'
})
export class DrugsComponent implements OnInit{
  drugs:any[]=[];
  drug ={
    name1:'',
    name2:'',
    dose:'',
    price :0
  }
  constructor(private dataservice:DataserviceService){};
  ngOnInit(): void {
    this.drugs= this.dataservice.getdrugs();
    console.log(this.drugs);
  }
  getdrug(name1:string, name2:string, dose:string , price :number){
    this.drug.name1 =name1;
    this.drug.name2 =name2;
    this.drug.dose =dose;
    this.drug.price =price;
    this.onsubmit();
  }
  onsubmit(){
    this.dataservice.addDrug(this.drug);
  }
}
