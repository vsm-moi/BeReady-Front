import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {IonicModule} from "@ionic/angular";
import { addIcons } from 'ionicons';
import { heart } from 'ionicons/icons';

@Component({
  selector: 'app-root',
    imports: [RouterOutlet, IonicModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    constructor() {
        /**
         * Any icons you want to use in your application
         * can be registered in app.component.ts and then
         * referenced by name anywhere in your application.
         */
        addIcons({ heart });
    }
}
