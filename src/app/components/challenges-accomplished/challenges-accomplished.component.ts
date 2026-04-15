import {Component, input} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {GetUserChallengeDto} from "../../services/api";

@Component({
    selector: 'app-challenges-accomplished',
    templateUrl: './challenges-accomplished.component.html',
    styleUrls: ['./challenges-accomplished.component.scss'],
    imports: [
        IonicModule
    ]
})
export class ChallengesAccomplishedComponent {
    userChallenges = input.required<GetUserChallengeDto[]>();

    converterHours(hours: number) {
        const day = Math.floor(hours / 24);
        const week = Math.floor(day / 7);
        const month = Math.floor(week / 4);
        const year = Math.floor(month / 12);

        switch (true) {
            case year > 0:
                return `${year} an${year > 1 ? 's' : ''}`;

            case month > 0:
                return `${month} mois`;

            case week > 0:
                return `${week} semaine${week > 1 ? 's' : ''}`;

            case day > 0:
                return `${day} jour${day > 1 ? 's' : ''}`;

            default:
                return `${hours} heure${hours > 1 ? 's' : ''}`;
        }
    }
}
