import {Component, input} from '@angular/core';
import {IonicModule} from "@ionic/angular";

@Component({
    selector: 'app-title-part',
    templateUrl: './title-part.component.html',
    styleUrls: ['./title-part.component.scss'],
    imports: [
        IonicModule
    ]
})
export class TitlePartComponent {
    textInfo = input('', {
        transform: (x: string) => x.toUpperCase()
    });
}
