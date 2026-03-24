import {Component, inject, signal, viewChild} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {SignInFormComponent} from "../../components/sign-in-form/sign-in-form.component";
import {SignOnFormComponent} from "../../components/sign-on-form/sign-on-form.component";
import {AuthManageService} from "../../services/auth-manage";
import {firstValueFrom} from "rxjs";
import {UsersService} from "../../services/api";

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    imports: [
        IonicModule,
        SignInFormComponent,
        SignOnFormComponent
    ]
})
export class LoginComponent {
    authState = signal<boolean>(true)
    login = viewChild<SignInFormComponent>('loginForm');
    user = viewChild<SignOnFormComponent>('userForm');

    private authManageService = inject(AuthManageService);
    private usersService = inject(UsersService);

    async createAccount() {
        if (this.authState()) {
            this.authState.set(false);
        } else if (this.authState() == false) {
            await this.addUser();
            this.authState.set(true);
        }
    }

    connectUser() {
        const user = this.login().loginForm.getRawValue();
        console.log(user);
        this.authManageService.connectUser(user.username, user.password);
    }

    async addUser() {
        if (this.user().userForm.invalid) {
            console.log('Erreur d\'écriture dans le formulaire');
            return;
        }
        try {
            const users = this.user().userForm.getRawValue();
            await firstValueFrom(this.usersService.createUserEndpoint(users))
            console.log('Utilisateur crée : ' + users);
        } catch (e) {
            console.log(e);
        }
    }
}
