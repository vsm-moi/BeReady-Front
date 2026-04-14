import {Component, input} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {GetUserDetailsDto, GetUserDto} from "../../services/api";

@Component({
    selector: 'app-generic-user-info',
    templateUrl: './generic-user-info.component.html',
    styleUrls: ['./generic-user-info.component.scss'],
    imports: [
        IonicModule
    ]
})
export class GenericUserInfoComponent {
    userInfo = input.required<GetUserDetailsDto | GetUserDto>()
}
