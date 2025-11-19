import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataserviceService } from './../dataservice.service';
import { Component, NgModule, OnInit } from '@angular/core';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './doctors.component.html',
  styleUrls: ['./doctors.component.css']
})
export class DoctorsComponent implements OnInit {
  constructor(private dataService: DataserviceService) { }
  filteredDoc2 :any [] = [];
  doctors: any[] = [];
  appoint: any[] = [];
  bookedIndex: (number | null)[] = []; 
  area:any =[];
  spec:any[] =[];
  ngOnInit() {
    this.doctors = this.dataService.getdoctor();
    this.appoint = this.dataService.getappointments();
    this.area = this.dataService.gettown();
    this.spec = this.dataService.getspec();
    this.filteredDoc2 = this.dataService.getdoctor();
    console.log(this.doctors);
    console.log(this.area)
    console.log("spe"+ this.spec )
    console.log('filterrrrsddddddd')
    console.log(this.filteredDoc2);

  }
  disabledButtons: Set<string> = new Set();
  addedapp= {name:'',spec:'',fees:'',app:'',add:''};
  test:any;
  appointment(event: Event, doctorIndex: number, appointmentIndex: number) {
    
    const key = `${doctorIndex}-${appointmentIndex}`;
    if (this.disabledButtons.has(key)) return;
    const button = event.target as HTMLButtonElement;
    this.bookedIndex[doctorIndex] = appointmentIndex;

    button.classList.add('disabled');
    button.style.backgroundColor = 'green';
    button.style.color = 'white';
    this.addedapp.name=this.doctors[doctorIndex].name;
    this.addedapp.spec=this.doctors[doctorIndex].specialty;
    this.addedapp.fees=this.doctors[doctorIndex].fees;
    this.addedapp.app = this.appoint[appointmentIndex].time;
    this.addedapp.add = this.doctors[doctorIndex].address;
    console.log(`Appointment booked for ${this.doctors[doctorIndex].name} at ${this.appoint[appointmentIndex].time}`);
    this.onsubmit();
    console.log( this.addedapp);
    this.test = this.dataService.getAppointment();
    console.log('test');
    console.log(this.test);
    console.log('dataservice');
    console.log(this.dataService.bookedAppointments[0]);
    
  }
  onsubmit(){
    this.dataService.addAppointment(this.addedapp);
  }

  selectedOption: string = ''; 
  selectedtown: string ='';
  
  onspecChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.selectedOption = selectElement.value;
    console.log('Selected specialty:', this.selectedOption);
    this.onsearch();
  }
  ontownChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.selectedtown = selectElement.value;
    console.log('Selected town:', this.selectedtown);
    this.onsearch2();
  }
  filter:string = '';
  filteredDoc :any [] = [];
  onsearch()
  {
  const query = this.selectedOption.trim().toLowerCase();
  console.log ('filter v' + this.filter);
  if(!query){
    this.filteredDoc = [...this.doctors];
    console.log ('query if' , query);
    return;
  }

    this.filteredDoc = this.doctors.filter(doctor =>
      doctor.specialty .toLowerCase().includes(query) || doctor.address.toLowerCase().includes(query)
    );
    console.log ('query' , query);
    console.log ( 'filter' , this.filteredDoc);
    this.onsearch2();
  }
 
  onsearch2()
  {
  const query = this.selectedtown.trim().toLowerCase();
  console.log ('filter t' + this.filter);
  if(!query){
    this.filteredDoc2= [...this.filteredDoc]
    console.log ('query if 2' , query);
    return;
  }

    this.filteredDoc2 = this.filteredDoc.filter(doctor =>
       doctor.address.toLowerCase().includes(query)
    );
    console.log ('query' , query);
    console.log ( 'filter' , this.filteredDoc2);
  
  }
  


}