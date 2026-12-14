import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  user: any;
  constructor(
    private auth: Auth,
    private router: Router
  ){this.user = this.auth.getUser(); }
  goAdmin(){
    this.router.navigate(['/admin'])
  }
  logout(){
    this.auth.logout();
    this.router.navigate(['/login'])
  }
}
