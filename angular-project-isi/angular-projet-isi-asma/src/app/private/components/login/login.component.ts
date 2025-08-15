import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  emailError: string = '';
  passwordError: string = '';
  isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  login() {
    // Reset previous errors
    this.errorMessage = '';
    this.emailError = '';
    this.passwordError = '';

    // Basic validation
    if (!this.email) {
      this.emailError = 'Please enter your email address';
      return;
    }

    if (!this.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      this.emailError = 'Please enter a valid email address';
      return;
    }

    if (!this.password) {
      this.passwordError = 'Please enter your password';
      return;
    }

    this.isLoading = true;

    this.authService.login(this.email, this.password).subscribe({
      next: (result) => {
        this.isLoading = false;
        
        if (result.message === 'login success') {
          const storedAccountType = localStorage.getItem('role');
          if (storedAccountType) {
            this.router.navigateByUrl('/dashboard');
          } else {
            this.errorMessage = 'Unable to determine your role. Please contact support.';
          }
        } else {
          // Handle specific error cases
          switch (result.message) {
            case 'email does not match':
              this.emailError = 'Email address not found';
              break;
            case 'password not match':
              this.passwordError = 'Incorrect password';
              break;
            case 'account not verified':
              this.errorMessage = 'Your account is not verified. Please check your email.';
              break;
            case 'account locked':
              this.errorMessage = 'Your account is temporarily locked. Please try again later or contact support.';
              break;
            default:
              this.errorMessage = 'Login failed. Please try again.';
          }
        }
      },
      error: (error) => {
        this.isLoading = false;
        console.error('Login error:', error);
        
        if (error.status === 0) {
          this.errorMessage = 'Unable to connect to the server. Please check your internet connection.';
        } else if (error.status === 500) {
          this.errorMessage = 'Server error. Please try again later.';
        } else {
          this.errorMessage = 'An unexpected error occurred. Please try again.';
        }
      }
    });
  }

  clearError(field: string) {
    if (field === 'email') {
      this.emailError = '';
    } else if (field === 'password') {
      this.passwordError = '';
    }
    this.errorMessage = '';
  }
}