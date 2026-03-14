import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {IonicModule} from "@ionic/angular";
import { addIcons } from 'ionicons';
import { heart, person, personAdd, home, people, chatbubbles, ribbon, cog } from 'ionicons/icons';

@Component({
  selector: 'app-root',
    imports: [RouterOutlet, IonicModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    constructor() {
        addIcons({ heart, personAdd, person, home, people, chatbubbles, ribbon, cog });
    }
}
