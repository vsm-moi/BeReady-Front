import {Component, inject, output} from '@angular/core';
import {IonicModule, LoadingController, NavController, ToastController} from "@ionic/angular";
import {logOutOutline, chevronForwardOutline, chevronBack} from "ionicons/icons";
import {addIcons} from "ionicons";
import {AuthManageService} from "../../services/auth-manage";
import {createFixResponseForZoneTests} from "@angular/cli/src/commands/mcp/tools/onpush-zoneless-migration/prompts";
import {firstValueFrom} from "rxjs";
import {UsersService} from "../../services/api";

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
    private toastCtrl = inject(ToastController);
    private usersService = inject(UsersService);

    options = [1, 2, 3, 4, 5, 6];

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

    async deleteUser() {
        const loading = await this.loadCtrl.create({
            message: 'Déconnexion en cours...',
            spinner: 'lines-sharp-small'
        });
        await loading.present();

        try {
            await firstValueFrom(this.usersService.deleteUserEndpoint());

            this.authManageService.logout();
            await this.navCtrl.navigateRoot('/');

            const toast = await this.toastCtrl.create({
                message: 'Compte supprimé',
                duration: 2000,
                color: 'success'
            });
            await toast.present();
        } catch {
            const toast = await this.toastCtrl.create({
                message: 'Suppression impossible',
                duration: 2000,
                color: 'danger'
            });
            await toast.present();
        }

        await loading.dismiss();
    }
}