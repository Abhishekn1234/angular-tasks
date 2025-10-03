import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';  // <-- Add this

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ReactiveFormsModule], // <-- include CommonModule
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  regForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.regForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(4)]],
      lastName: ['', [Validators.required, Validators.minLength(1)]],
      email: ['', [Validators.required, Validators.email]],
      age:['',Validators.required],
      // phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      gender: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(5)]],
      confirmPassword: ['', [Validators.required]]
    });
  }

  onSubmit() {
    if (this.regForm.valid) {
      console.log(this.regForm.value);
      alert('Registration success');
    } else {
      this.regForm.markAllAsTouched();
    }
  }

  get f() {
    return this.regForm.controls;
  }
}


