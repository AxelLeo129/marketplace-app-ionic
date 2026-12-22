import { Component, ViewChild, ChangeDetectionStrategy } from "@angular/core";
import { IonDatetime } from "@ionic/angular/lazy";
import { GeneralService } from "src/app/services/general.service";
import { GlobalService } from "src/app/services/global/global.service";
import { StorageService } from "src/app/services/storage/storage.service";

/**
 * Componente para seleccionar la fecha de nacimiento del usuario.
 * Este componente permite al usuario seleccionar su fecha de nacimiento y la guarda en el almacenamiento local.
 */
@Component({
  selector: 'app-search-location',
  templateUrl: './birth-day.component.html',
  styleUrls: ['./birth-day.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class BirthDayComponent {

    @ViewChild('datePicker') datePicker!: IonDatetime;
    public maxDate: string = new Date().toISOString().split('T')[0];

    /**
     * Constructor del componente BirthDayComponent.
     * @param storageService - Servicio para manejar almacenamiento local.
     * @param generalService - Servicio general para manejar peticiones HTTP.
     * @param globalService - Servicio global para manejar configuraciones y utilidades.
     */
    constructor(private storageService: StorageService, private generalService: GeneralService, private globalService: GlobalService) { }

    /**
     * Método que se ejecuta al inicializar el componente.
     * Establece la fecha máxima del selector de fecha como la fecha actual.
     */
    submit(): void {
        if(this.datePicker.value && typeof this.datePicker.value === 'string') {
            this.globalService.setLoader();
            this.generalService.post('/auth/birthdate', { birthdate: this.datePicker.value.split("T")[0] }).then(async () => {
                await this.generalService.patch('/users/onboarding/NEXT', { "step": "BIRTH_DATE" });
                const response1: any = await this.generalService.get('/users/my-profile');
                if (response1 && response1?.result) {
                    this.storageService.setStorage('user', JSON.stringify(response1.result));
                }
                this.globalService.modalDismiss();
            }).catch((error) => {
                console.error('Error:', error);
            }).finally(() => {
                this.globalService.hideLoader();
            });
        }
    }

}