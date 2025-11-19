import { Component,OnInit } from '@angular/core';
import { DataserviceService } from '../dataservice.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-sign',
  standalone: true,
  imports: [],
  templateUrl: './sign.component.html',
  styleUrl: './sign.component.css'
})
export class SignComponent implements OnInit{
  constructor(private dataService: DataserviceService, private router: Router) {}  
  users:any[]=[];
  ngOnInit(){
    this.users=this.dataService.getmails();

  }
  
  Email:string='';
  pass:any;
  phone:string='';
  address:string='';

  getEmail(email: string,password:any,phone:string,address:string){
    this.Email=email;
    this.pass=password;
    this.phone=phone;
    this.address=address;
    console.log(this.Email, ": Email");
    console.log(this.pass, ":password");
    console.log(this.phone, ":phone");
    console.log(this.address, ":address");
  }

  checkall(){
    const exists = this.users.some(user => user.email === this.Email && user.password === this.pass);
    console.log("both check:", exists );

    if(exists){
      alert("You are signed in now");
      this.router.navigate(['/home']);
    }else{
      alert("Wrong username or Password");
    }
  }
  signup(){
    this.router.navigate(['/signup']);
  }
}
