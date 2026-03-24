import {Component} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {LoginComponent} from "./pages/login/login.component";

@Component({
    selector: 'app-root',
    imports: [IonicModule, LoginComponent],
    templateUrl: './app.html',
    styleUrl: './app.css'
})
export class App {
}
