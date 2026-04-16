import {Component, inject, input, OnInit, output} from '@angular/core';
import {AlertController, IonicModule, LoadingController, ToastController} from "@ionic/angular";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {GetUserDetailsDto, UsersService} from "../../services/api";
import {firstValueFrom} from "rxjs";

@Component({
    selector: 'app-password-form',
    templateUrl: './password-form.component.html',
    styleUrls: ['./password-form.component.scss'],
    imports: [
        IonicModule,
        ReactiveFormsModule
    ]
})
export class PasswordFormComponent {
    private toastCtrl = inject(ToastController);
    private loadCtrl = inject(LoadingController);
    private usersServices = inject(UsersService);

    passwordForm: FormGroup = new FormGroup({
        password: new FormControl<string>(null, [Validators.required,
            Validators.minLength(12),
            Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*?[#?!_@$%^&*-])/)])
    });

    async updatePassword() {
        const loading = await this.loadCtrl.create({
            message: 'Vérification...',
            spinner: 'lines-sharp-small'
        });
        await loading.present();

        if (this.passwordForm.invalid) {
            const toast = await this.toastCtrl.create({
                message: 'Mot de passe incorrect',
                duration: 2000,
                color: 'danger'
            });
            this.passwordForm.reset();
            await loading.dismiss();
            await toast.present();

            return;
        }
        await loading.dismiss();

        const loading2 = await this.loadCtrl.create({
            message: 'Modification...',
            spinner: 'lines-sharp-small'
        });
        await loading2.present();

        try {
            await firstValueFrom(this.usersServices.patchUserPasswordEndpoint(this.passwordForm.getRawValue()));

            const toast = await this.toastCtrl.create({
                message: 'Modification réussie',
                duration: 2000,
                color: 'success'
            });

            this.passwordForm.reset();

            await loading2.dismiss();
            await toast.present();
        } catch (error) {
            const toast = await this.toastCtrl.create({
                message: 'Modification impossible',
                duration: 2000,
                color: 'danger'
            });
            await loading2.dismiss();
            await toast.present();

            console.log(error.message);
        }
    }
}
