import {Component} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {logOutOutline, chevronForwardOutline} from "ionicons/icons";
import {addIcons} from "ionicons";

addIcons({
    'logout': logOutOutline,
    'chevron': chevronForwardOutline
});

@Component({
    selector: 'app-settings-options',
    templateUrl: './settings-options.component.html',
    styleUrls: ['./settings-options.component.scss'],
    imports: [
        IonicModule
    ]
})
export class SettingsOptionsComponent {

    options = [1, 2, 3, 4, 5, 6];
}
