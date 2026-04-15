import {Component, inject, OnInit, signal} from '@angular/core';
import {IonicModule, LoadingController, ToastController} from "@ionic/angular";
import {addIcons} from "ionicons";
import {personOutline, addOutline, settingsOutline} from "ionicons/icons";
import {TitlePartComponent} from "../../components/title-part/title-part.component";
import {ChallengeCardComponent} from "../../components/challenge-card/challenge-card.component";
import {
    GetRandomChallengeDto,
    GetUserChallengeDto,
    GetUserDetailsDto,
    RandomchallengesService,
    UsersService
} from "../../services/api";
import {firstValueFrom} from "rxjs";
import {SettingsOptionsComponent} from "../../components/settings-options/settings-options.component";
import {GenericUserInfoComponent} from "../../components/generic-user-info/generic-user-info.component";
import {
    ChallengesAccomplishedComponent
} from "../../components/challenges-accomplished/challenges-accomplished.component";

addIcons({
    'profile': personOutline,
    'add': addOutline,
    'settings': settingsOutline,
});

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    imports: [
        IonicModule,
        TitlePartComponent,
        ChallengeCardComponent,
        SettingsOptionsComponent,
        GenericUserInfoComponent,
        ChallengesAccomplishedComponent
    ]
})
export class HomeComponent implements OnInit {
    private randomChallengeService = inject(RandomchallengesService)
    private toastCtrl = inject(ToastController);
    private usersService = inject(UsersService);
    private loadCtrl = inject(LoadingController);

    randomChallenge = signal<GetRandomChallengeDto>({});
    user = signal<GetUserDetailsDto>({})
    userChallenge = signal<GetUserChallengeDto[]>([]);

    isModalOpen = false;

    async ngOnInit() {
        try {
            const randomChallenge = await firstValueFrom(this.randomChallengeService.generateRandomChallengeEndpoint());
            this.randomChallenge.set(randomChallenge);
        } catch {
            const toast = await this.toastCtrl.create({
                message: 'Impossible de générer un défi aléatoire',
                duration: 2000,
                color: 'danger'
            });
            await toast.present();
        }
    }

    async setOpen(isOpen: boolean) {
        if (isOpen) {
            const loading = await this.loadCtrl.create({
                message: 'Chargement...',
                spinner: 'lines-sharp-small'
            });
            await loading.present();
            try {
                const userInfo = await firstValueFrom(this.usersService.getUserDetailsEndpoint());
                const userChallenge = await firstValueFrom(this.usersService.getAllUserChallengesEndpoint());
                this.user.set(userInfo);
                this.userChallenge.set(userChallenge);
            } catch {
                const toast = await this.toastCtrl.create({
                    message: 'Impossible de charger les données du joueur',
                    duration: 2000,
                    color: 'danger'
                });
                await toast.present();
            }
            await loading.dismiss();
        }
        this.isModalOpen = isOpen;
    }
}