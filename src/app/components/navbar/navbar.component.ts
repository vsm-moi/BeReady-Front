import {Component} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {addIcons} from 'ionicons';
import {homeOutline, peopleOutline, globeOutline, statsChartOutline} from 'ionicons/icons';

addIcons({
    'home-outline': homeOutline,
    'people-outline': peopleOutline,
    'globe-outline': globeOutline,
    'stats-chart-outline': statsChartOutline
});

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss'],
    imports: [
        IonicModule
    ]
})
export class NavbarComponent {
}
