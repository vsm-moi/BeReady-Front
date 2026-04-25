import {Component, input} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {GetGroupDto} from "../../services/api";
import {addIcons} from "ionicons";
import {chatbubblesOutline, chevronForwardOutline} from "ionicons/icons";

addIcons({
    'group': chatbubblesOutline,
    'chevron': chevronForwardOutline,
});

@Component({
    selector: 'app-groups',
    templateUrl: './groups.component.html',
    styleUrls: ['./groups.component.scss'],
    imports: [
        IonicModule
    ]
})
export class GroupsComponent {
    groups = input.required<GetGroupDto[]>();
}
