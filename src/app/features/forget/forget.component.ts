import { Router } from '@angular/router';
import { AuthService } from './../../auth/services/auth.service';
import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { validate } from '@angular/forms/signals';



@Component({
  selector: 'app-forget',
  imports: [ReactiveFormsModule],
  templateUrl: './forget.component.html',
  styleUrl: './forget.component.css',
})
export class ForgetComponent {
 private readonly authService  = inject(AuthService)
 private readonly router = inject(Router)
  step = signal<number> (1);
  email: FormControl = new FormControl("", [Validators.required, Validators.email]);
  code: FormControl = new FormControl("", [Validators.required]);
  password: FormControl = new FormControl("", [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]);

  submitEmail(e:Event):void{

    e.preventDefault();
    if(this.email.valid){
      const data = {
        email: this.email.value
      };
      this.authService.forgetPassword(data).subscribe({
        next:(res)=>{
          console.log(res);
          this.step.set(2);
        },
        error:(err)=>{
          console.log(err);

        }
      })
    }
  }
  submitCode(e:Event):void{
    e.preventDefault();
    if (this.code.valid) {
      const data = {
        resetCode: this.code.value
      }
      this.authService.verifyCode(data).subscribe({
        next:(res)=>{
          console.log(res);
          this.step.set(3)
        },
        error:(err)=>{
          console.log(err);

        }
      })
    }
  }
  submitPassword(e:Event):void{
    e.preventDefault();
    if (this.password.valid) {
      const data = {
        email: this.email.value,
        newPassword: this.password.value
      }
      this.authService.resetPassword(data).subscribe({
        next:(res)=>{
          console.log(res);
          this.router.navigate(['./login'])
        },
        error:(err)=>{
          console.log(err);

        }
        })
    }
  }
}
