import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MenuComponent } from '../../core/menu/menu.component';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, MenuComponent, CommonModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent implements OnInit {
  rol: string = '';
  sidebarVisible: boolean = true;

  constructor(private router: Router, private auth: AuthService){}

  ngOnInit() {
    this.rol = this.auth.getrol();
    console.log(this.rol);
  }

  toggleSidebar() {
    this.sidebarVisible = !this.sidebarVisible;
  }


  logout(){
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('username');
      this.router.navigate(['/login']);
  }


}

}
