import { Component,OnInit } from '@angular/core';
import { DataserviceService } from '../dataservice.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rosheta',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './rosheta.component.html',
  styleUrl: './rosheta.component.css'
})
export class RoshetaComponent implements OnInit{
  prescriptions$: Observable<any[]>;
  pre:any[]=[];
  constructor(private dataService: DataserviceService) {
    this.prescriptions$ = this.dataService.getPrescriptions();
  }

  ngOnInit(): void {
    
    console.log("pre");
    
    console.log(this.prescriptions$);
    this.prescriptions$.subscribe(data => {
      console.log('Full prescription data:', data);
    });
  }
}