import { Component, OnInit } from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {LoginFormComponent} from "../../components/login-form/login-form.component";

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    imports: [
        IonicModule,
        LoginFormComponent
    ]
})
export class LoginComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
