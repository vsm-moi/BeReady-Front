import {Component, inject} from '@angular/core';
import {IonicModule, LoadingController, NavController} from "@ionic/angular";
import {logOutOutline, chevronForwardOutline} from "ionicons/icons";
import {addIcons} from "ionicons";
import {AuthManageService} from "../../services/auth-manage";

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
    private authManageService = inject(AuthManageService);
    private loadCtrl = inject(LoadingController);
    private navCtrl = inject(NavController);

    options = [1, 2, 3, 4, 5];

    async logOut(){
        const loading = await this.loadCtrl.create({
            message: 'Déconnexion en cours...',
            spinner: 'lines-sharp-small'
        });
        await loading.present();

        this.authManageService.logout();
        await this.navCtrl.navigateRoot('/');

        await loading.dismiss();
    }
}
