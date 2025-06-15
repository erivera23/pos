import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent implements OnInit {
  username = '';

  ngOnInit(): void {
    const session = localStorage.getItem('username');

    if(session){
      const user = JSON.parse(session);
      this.username = user?.nombre || 'Usuario';
    }
  }
}
