import { Component, Input, OnInit } from '@angular/core';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { UserService } from '../../services/user.service';
import { Profile } from '../../models/profile';
import { User } from '../../models/user';
import { CommonModule } from '@angular/common';
import { ImagenPipe } from '../../pipes/imagen.pipe';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, ImagenPipe, RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  private linktTheme = document.querySelector('.dark');// se comunica el id pulsado

  userprofile!: any;
  user: User;
  error!: string;
  id: any;
  profile!: Profile;

  menuOpen = false;
  isDarkMode = false;

  constructor(
    private usuarioService: UserService,
    private router: Router,
    private profileService: ProfileService,
  ) {
    this.user = usuarioService.usuario;
  }

  ngOnInit() {
    let USER = localStorage.getItem('user');
    this.user = USER ? JSON.parse(USER) : null;

    if (!this.user || !this.user.uid) {
      this.router.navigateByUrl('/login');
      return;
    }

    this.id = this.user.uid;
    this.listar();

    if (localStorage.getItem('dark')) {
      this.applyDarkTheme(true);
    }
  }

  listar() {
    this.profileService.listarUsuario(this.user.uid).subscribe(
      response => {
        this.profile = response;
      }
    );
  }

  toggleUserMenu() {
    this.menuOpen = !this.menuOpen;
  }

  openMenu() {
    const menuLateral = document.getElementsByClassName('mini-sidebar');
    for (let i = 0; i < menuLateral.length; i++) {
      menuLateral[i].classList.toggle('show-sidebar');
    }
  }

  logout() {
    this.menuOpen = false;
    this.usuarioService.logout();
  }

  darkmode(dark: string) {
    const nextState = !this.isDarkMode;
    this.applyDarkTheme(nextState, dark);
  }

  private applyDarkTheme(enable: boolean, storageValue: string = 'dark') {
    this.isDarkMode = enable;
    const body = document.querySelector('body');
    const header = document.querySelector('header');
    const aside = document.querySelector('aside');

    if (enable) {
      body?.classList.add('dark');
      header?.classList.add('dark');
      aside?.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('dark', storageValue);
    } else {
      body?.classList.remove('dark');
      header?.classList.remove('dark');
      aside?.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.removeItem('dark');
    }
  }


}
