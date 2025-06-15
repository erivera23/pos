import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MenuComponent } from '../../core/menu/menu.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, MenuComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  constructor(private router: Router){}

  logout(){
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('username');
      this.router.navigate(['/login']);
  }
}

}
