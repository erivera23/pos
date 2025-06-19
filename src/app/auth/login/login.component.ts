import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onLogin(event: Event) {
    event.preventDefault();

    const { username, password } = this.loginForm.value;
    
    this.auth.login(username, password).subscribe(
      (res) => {
        if (res.success) {
          
          console.log('¡Login correcto!');
          localStorage.setItem('username', JSON.stringify(res.username));
          this.router.navigate(['/dashboard']);
        } else {
          alert('Credenciales incorrectas');
        }
      },
      (err) => {
        console.error(err);
        
      }
    );
  }

}
