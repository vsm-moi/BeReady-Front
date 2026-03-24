import {Component, inject, signal, viewChild} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {SignInFormComponent} from "../../components/sign-in-form/sign-in-form.component";
import {SignOnFormComponent} from "../../components/sign-on-form/sign-on-form.component";
import {AuthManageService} from "../../services/auth-manage";
import {firstValueFrom} from "rxjs";
import {UsersService} from "../../services/api";
import {Router} from "@angular/router";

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
    errorMessage = signal<string | null>(null);
    login = viewChild<SignInFormComponent>('loginForm');
    user = viewChild<SignOnFormComponent>('userForm');

    private authManageService = inject(AuthManageService);
    private usersService = inject(UsersService);
    private router = inject(Router);

    async createAccount() {
        if (this.authState()) {
            this.authState.set(false);
        } else if (this.authState() == false) {
            if (await this.addUser()) {
                this.authState.set(true);
            }
        }
    }

    async connectUser() {
        const user = this.login().loginForm.getRawValue();
        this.errorMessage.set(null);

        try {
            await this.authManageService.connectUser(user.username, user.password);

            await this.router.navigate(['/home']);
        } catch (e) {
            console.error('Connexion échouée', e);

            if (e.status === 401) {
                this.errorMessage.set("Mot de passe incorrect");
            } else if (e.status === 404) {
                this.errorMessage.set("Utilisateur introuvable");
            } else {
                this.errorMessage.set("Erreur de connexion");
            }

            this.login().loginForm.reset();
        }
    }

    async addUser() {
        if (this.user().userForm.invalid) {
            console.log('Erreur d\'écriture dans le formulaire');
            this.user().userForm.reset();
            return false;
        }
        try {
            const users = this.user().userForm.getRawValue();
            await firstValueFrom(this.usersService.createUserEndpoint(users))
            console.log('Utilisateur crée : ' + users);
            return true;
        } catch (e) {
            console.log(e);
            return false
        }
    }
}
