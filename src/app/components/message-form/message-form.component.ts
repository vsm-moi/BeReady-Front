import {Component} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {addIcons} from "ionicons";
import {sendOutline} from 'ionicons/icons';
addIcons({
    "send-outline" : sendOutline
})

@Component({
    selector: 'app-message-form',
    templateUrl: './message-form.component.html',
    styleUrls: ['./message-form.component.scss'],
    imports: [
        IonicModule,
        ReactiveFormsModule
    ]
})
export class MessageFormComponent {
    messageForm: FormGroup = new FormGroup({
        libelle: new FormControl<string>(null, [Validators.required]),
    })
}
