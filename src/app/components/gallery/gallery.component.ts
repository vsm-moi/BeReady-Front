import {Component, inject, OnInit, signal} from '@angular/core';
import {IonicModule, LoadingController, ToastController} from "@ionic/angular";
import {GetUserProofDto, UsersService} from "../../services/api";
import {firstValueFrom} from "rxjs";
import {addIcons} from "ionicons";
import {closeCircleOutline, imageOutline} from "ionicons/icons";

addIcons({
    'close-circle-outline': closeCircleOutline,
    'image': imageOutline,
})

@Component({
    selector: 'app-gallery',
    templateUrl: './gallery.component.html',
    styleUrls: ['./gallery.component.scss'],
    imports: [
        IonicModule
    ]
})
export class GalleryComponent implements OnInit {
    private loadCtrl = inject(LoadingController);
    private usersService = inject(UsersService);
    private toastCtrl = inject(ToastController);

    proofs = signal<GetUserProofDto[]>([]);
    selectedProof = signal<string>("");

    modal = false;

    async ngOnInit() {
        const loading = await this.loadCtrl.create({
            message: 'Chargement...',
            spinner: 'lines-sharp-small'
        });
        await loading.present();

        try {
            const proofs = await firstValueFrom(this.usersService.getAllUserProofsEndpoint());
            this.proofs.set(proofs);

            await loading.dismiss();
        } catch {
            const toast = await this.toastCtrl.create({
                message: 'Impossible de charger la galerie photos',
                duration: 2000,
                color: 'danger'
            });
            await loading.dismiss();
            await toast.present();
        }
    }

    async openProof(proof: string) {
        const loading = await this.loadCtrl.create({
            message: 'Chargement...',
            spinner: 'lines-sharp-small'
        });
        await loading.present();

        this.selectedProof.set(proof);
        this.modal = true;

        await loading.dismiss();
    }

    closeProof() {
        this.modal = false;
    }
}
