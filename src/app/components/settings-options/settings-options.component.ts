import {Component, inject, output} from '@angular/core';
import {IonicModule, LoadingController, NavController} from "@ionic/angular";
import {logOutOutline, chevronForwardOutline, chevronBack} from "ionicons/icons";
import {addIcons} from "ionicons";
import {AuthManageService} from "../../services/auth-manage";
import {ModalComponent} from "../modal/modal.component";

addIcons({
    'logout': logOutOutline,
    'chevron': chevronForwardOutline,
    'chevron-back': chevronBack
});

@Component({
    selector: 'app-settings-options',
    templateUrl: './settings-options.component.html',
    styleUrls: ['./settings-options.component.scss'],
    imports: [
        IonicModule,
    ]
})
export class SettingsOptionsComponent {
    private authManageService = inject(AuthManageService);
    private loadCtrl = inject(LoadingController);
    private navCtrl = inject(NavController);

    options = [1, 2, 3, 4, 5];

    navigate = output<'profile' | 'password' | 'designation' | 'gallery'>();

    async logOut() {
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