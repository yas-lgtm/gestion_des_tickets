import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent {
    username = '';
    password = '';
    hide = true;

    constructor(
        private router: Router,
        private authService: AuthService,
        private snackBar: MatSnackBar
    ) {}

    login() {
        this.authService.login(this.username, this.password).subscribe({
            next: res => {
                localStorage.setItem('token', res.token);
                this.router.navigate(['/tickets']);
            },
            error: () => {
                this.snackBar.open('Identifiants invalides', 'Fermer', {
                  duration: 3000,
                  panelClass: ['snackbar-error']
                });
            }
        });
    }
}
