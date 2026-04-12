import {Component, inject, OnInit, signal} from '@angular/core';
import {IonicModule, ToastController} from "@ionic/angular";
import { addIcons } from "ionicons";
import { walkOutline, addOutline } from "ionicons/icons";
import { TitlePartComponent } from "../../components/title-part/title-part.component";
import { ChallengeCardComponent } from "../../components/challenge-card/challenge-card.component";
import * as signalR from '@microsoft/signalr';
import {GetRandomChallengeDto, RandomchallengesService} from "../../services/api";
import {firstValueFrom} from "rxjs";

addIcons({
    'profile': walkOutline,
    'add': addOutline,
});

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    imports: [
        IonicModule,
        TitlePartComponent,
        ChallengeCardComponent
    ]
})
export class HomeComponent implements OnInit {

    // private connection: signalR.HubConnection;
    //
    // ngOnInit(): void {
    //     this.connection = new signalR.HubConnectionBuilder()
    //         .withUrl('http://localhost:5235/timeHub', {
    //             withCredentials: true
    //         })
    //         .build();
    //
    //     this.connection.on('ReceiveTime', (time) => {
    //         console.log('Server time:', time);
    //     });
    //
    //     this.connection.start()
    //         .then(() => {
    //             console.log('Connected to SignalR');
    //             this.connection.invoke('SendTime');
    //         })
    //         .catch(err => console.error('Connection error:', err));
    // }

    private randomChallengeService = inject(RandomchallengesService)
    private toastCtrl = inject(ToastController);

    randomChallenge = signal<GetRandomChallengeDto>({});

    async ngOnInit() {
        try {
            const randomChallenge = await firstValueFrom(this.randomChallengeService.generateRandomChallengeEndpoint());
            this.randomChallenge.set(randomChallenge);
        }
        catch {
            const toast = await this.toastCtrl.create({
                message: 'Impossible de générer un défi aléatoire',
                duration: 2000,
                color: 'danger'
            });
            await toast.present();
        }
    }
}