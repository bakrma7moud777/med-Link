import { Component } from '@angular/core';
import { DataserviceService } from '../dataservice.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  newUser = { email: '', password: '' };

  constructor(private dataService: DataserviceService,private routr: Router) {}



  getEmail(email: string,password:any){
    if (email=='' || password== ''){
        alert('please enter user name and password')
    }else{
    this.newUser.email=email;
    this.newUser.password=password;
    console.log(this.newUser.email, ": Email");
    console.log(this.newUser.password, ":password");
    console.log(this.newUser, ":new user");
    this.onSubmit();
  }
    
  }
  onSubmit() {
    this.dataService.adduser(this.newUser);
    alert('User added successfully!');
    this.newUser = { email: '', password: '' };
    this.routr.navigate(['/sign']);
  }
}
