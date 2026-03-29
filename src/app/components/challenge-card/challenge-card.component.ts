import { Component, OnInit } from '@angular/core';
import {IonicModule} from "@ionic/angular";

@Component({
    selector: 'app-challenge-card',
    templateUrl: './challenge-card.component.html',
    styleUrls: ['./challenge-card.component.scss'],
    imports: [
        IonicModule
    ]
})
export class ChallengeCardComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
