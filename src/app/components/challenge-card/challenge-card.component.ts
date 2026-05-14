import {Component, inject, input, viewChild} from '@angular/core';
import {IonicModule, LoadingController, ToastController} from "@ionic/angular";
import {GetRandomChallengeDto, RandomchallengesService} from "../../services/api";
import {firstValueFrom} from "rxjs";
import {TooltipComponent} from "../tooltip/tooltip.component";
import {ProofFormComponent} from "../proof-form/proof-form.component";
import {addIcons} from "ionicons";
import {checkmarkCircleOutline} from "ionicons/icons";

addIcons({
    "checkmark-circle": checkmarkCircleOutline,
})

@Component({
    selector: 'app-challenge-card',
    templateUrl: './challenge-card.component.html',
    styleUrls: ['./challenge-card.component.scss'],
    imports: [
        IonicModule,
        TooltipComponent,
        ProofFormComponent
    ]
})
export class ChallengeCardComponent {
    private randomChallengesService = inject(RandomchallengesService);
    private toastCtrl = inject(ToastController);
    private loadCtrl = inject(LoadingController);

    challenge = input.required<GetRandomChallengeDto>();
    proof = viewChild<ProofFormComponent>('proofForm');

    isModalOpen = false;

    async setOpen(isOpen: boolean) {
        this.isModalOpen = isOpen;
    }

    async sendProof(randomChallengeId: number) {
        const file = this.proof().proofForm.value.proof;

        if (!file) {
            const toast = await this.toastCtrl.create({
                message: 'Aucune preuve n\'a été déposée',
                duration: 2000,
                color: 'danger'
            });
            await toast.present();
            return;
        }

        const loading = await this.loadCtrl.create({
            message: 'Chargement...',
            spinner: 'lines-sharp-small'
        });
        await loading.present();

        try {
            await firstValueFrom(this.randomChallengesService.patchProofEndpoint(randomChallengeId, file));

            this.isModalOpen = false;
            const toast = await this.toastCtrl.create({
                message: 'La preuve de ta réussite a bien été déposée',
                duration: 2000,
                color: 'success'
            });
            await toast.present();
        } catch (e) {
            this.isModalOpen = false;
            const toast = await this.toastCtrl.create({
                message: e.error ?? "Impossible de déposer une preuve",
                duration: 2000,
                color: 'danger'
            });
            await toast.present();
        }
        await loading.dismiss();
    }
}