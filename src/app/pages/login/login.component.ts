import {Component, signal} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {LoginFormComponent} from "../../components/login-form/login-form.component";
import {SignOnFormComponent} from "../../components/sign-on-form/sign-on-form.component";

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    imports: [
        IonicModule,
        LoginFormComponent,
        SignOnFormComponent
    ]
})
export class LoginComponent {
    authState = signal<boolean>(true)

    createAccount(): void {
        if (this.authState()) {
            this.authState.set(false);
        }else
            if (this.authState() == false) {
            this.authState.set(true);
        }
    }
}
