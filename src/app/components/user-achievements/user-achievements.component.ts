import {Component, input} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {checkmarkCircleOutline, trophyOutline} from "ionicons/icons";
import {addIcons} from "ionicons";
import {GetAchievementDto} from "../../services/api";

addIcons({
    'check': checkmarkCircleOutline,
    'trophy': trophyOutline
});

@Component({
    selector: 'app-user-achievements',
    templateUrl: './user-achievements.component.html',
    styleUrls: ['./user-achievements.component.scss'],
    imports: [
        IonicModule
    ]
})
export class UserAchievementsComponent {
    achievements = input.required<GetAchievementDto[]>();
}
