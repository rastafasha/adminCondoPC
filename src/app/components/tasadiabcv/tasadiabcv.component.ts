import { Component } from '@angular/core';
import { TasabcvService } from '../../services/tasabcv.service';
import { CommonModule, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LoadingComponent } from "../../shared/loading/loading.component";

@Component({
  selector: 'app-tasadiabcv',
  imports: [CommonModule, RouterLink, LoadingComponent],
  templateUrl: './tasadiabcv.component.html',
  styleUrls: ['./tasadiabcv.component.css']
})
export class TasadiabcvComponent {

  isLoading:boolean = false;
  isProfile:boolean = false;
  sincronizando:boolean = false;
  precio_dia!:number;
  precio_fecha!:Date;
  user:any;

  constructor(
    private tasaBcvService: TasabcvService,
  ) {
  }
  ngOnInit() {
    this.getTasaDBcvdelDia();
    const USER = localStorage.getItem('user');
    this.user = USER ? JSON.parse(USER) : null;
  }
  getTasaDBcvdelDia() {
    this.isLoading = true;
    this.tasaBcvService.getUltimaTasa().subscribe((resp:any)=>{
      this.precio_dia = resp.precio_dia;
      this.precio_fecha = resp.createdAt;
      this.isLoading = false;
      // console.log(resp);
    })
  }

  sincronizarBcv(): void {
      this.sincronizando = true;
  
      this.tasaBcvService.actualizarTasasBcv().subscribe({
        next: (resp) => {
          this.sincronizando = false;
        },
        error: (err) => {
          this.sincronizando = false;
          console.error('Error al iniciar la sincronización:', err);
        }
      });
    }
}
