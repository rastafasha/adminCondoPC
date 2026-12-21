import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  @ViewChild('sidenav') sidenav: any;

  public user: User;
  error!: string;
  id: any;
  roleid!: number;

  constructor(
    private userService: UserService,
    private activatedRoute: ActivatedRoute,
  ) {
    this.user = userService.usuario;
  }

  ngOnInit(): void {
    let USER = localStorage.getItem('user');
    this.user = USER ? JSON.parse(USER) : null;
    if (this.user) {
      this.id = this.user.uid;
    }
  }

  toggleNav() {
    this.sidenav?.toggle();
  }

  closeMobileMenu(): void {
    const menuLateral = document.getElementsByClassName('mini-sidebar');
    for (let i = 0; i < menuLateral.length; i++) {
      menuLateral[i].classList.remove('show-sidebar');
    }
  }

  logout(): void {
    this.closeMobileMenu();
    this.userService.logout();
  }
}
