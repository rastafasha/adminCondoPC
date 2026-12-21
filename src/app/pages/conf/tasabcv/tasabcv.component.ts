import { Component, Input } from '@angular/core';
import Swal from 'sweetalert2';
import { Tasabcv } from '../../../models/tasabcba';
import { TasabcvService } from '../../../services/tasabcv.service';
import { UserService } from '../../../services/user.service';
import { CommonModule, NgFor } from '@angular/common';
import { BackButtnComponent } from '../../../shared/backButtn/backButtn.component';
import { LoadingComponent } from '../../../shared/loading/loading.component';
import { FormsModule } from '@angular/forms';
import { switchMap, of, Observable, Subscription } from 'rxjs';
@Component({
  selector: 'app-tasabcv',
  imports: [CommonModule, BackButtnComponent, LoadingComponent,
    FormsModule, NgFor
  ],
  templateUrl: './tasabcv.component.html',
  styleUrls: ['./tasabcv.component.css'],
})
export class TasabcvComponent {
  @Input() displaycomponent: string = 'block';
  public tasasbcv!: Tasabcv[];
  error!: string;
  uploadError!: string;
  precio_dia!: number;
  tipoSeleccionado: boolean = false;
  sincronizando: boolean = false;
  title = 'Tasa de cambio BCV';
  isLoading: boolean = false;
  private subTasa?: Subscription;

  constructor(
    private tasaBcvService: TasabcvService,
    private accountService: UserService
  ) { }

  ngOnInit(): void {
    this.getTasa();
    this.accountService.closeMenu();

    // 2. Escucha cuando otro componente sincroniza o edita la tasa
        this.subTasa = this.tasaBcvService.tasaActualizada$.subscribe(() => {
          this.getTasa();
        });
  }

  ngOnDestroy(): void {
      this.subTasa?.unsubscribe();
    }


  getTasa() {
    this.isLoading = true;
    this.tasaBcvService.getTasas().subscribe((resp: any) => {
      this.tasasbcv = resp;
      this.isLoading = false;
    });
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


  save() {
    const data = {
      precio_dia: this.precio_dia,
    };
    this.tasaBcvService
      .createTasaBcv(data)
      .subscribe((resp: any) => {
        // console.log(resp);
        this.precio_dia;
        // this.tipo ='';
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Actualizado',
          showConfirmButton: false,
          timer: 1500,
        });
        this.getTasa();
      });
  }

  deleteTipoPago(tiposdepago: any) {
    this.tasaBcvService
      .deleteTasaBcv(tiposdepago.id)
      .subscribe((resp: any) => {
        this.getTasa();
      });
  }
}
