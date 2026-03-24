import {Component, inject, signal, viewChild} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {SignInFormComponent} from "../../components/sign-in-form/sign-in-form.component";
import {SignOnFormComponent} from "../../components/sign-on-form/sign-on-form.component";
import {firstValueFrom} from "rxjs";
import {AuthManageService} from "../../services/auth-manage";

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

    private authManageService = inject(AuthManageService);

    createAccount() {
        if (this.authState()) {
            this.authState.set(false);
        } else if (this.authState() == false) {
            this.authState.set(true);
        }
    }

    connectUser() {
        const user = this.login().loginForm.getRawValue();
        console.log(user);
        this.authManageService.connectUser(user.username, user.password);
    }
}
