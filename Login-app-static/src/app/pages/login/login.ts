import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login { 
  error ='';
  form: FormGroup;
  constructor(private fb: FormBuilder,
    private auth: Auth,
    private router: Router
  ){
     this.form = this.fb.group({
    userName:['', Validators.required],
    password:['', Validators.required]
  });
  }
 
  login(){
    const {userName, password} = this.form.getRawValue();
    const success = this.auth.login(
      userName!, password!
    );
    if(success){
      this.router.navigate(['/dashboard']);
      console.log(success)
    }else{
      console.log(success)
      this.error = 'Invalid Credentials'
    }

  }
 
}
