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
}
