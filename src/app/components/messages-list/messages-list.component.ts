import {Component, inject, input} from '@angular/core';
import {DatePipe} from "@angular/common";
import {IonicModule} from "@ionic/angular";
import {GetMessageDto} from "../../services/api";
import {jwtDecode} from "jwt-decode";
import {AuthManageService} from "../../services/auth-manage";
import {TitlePartComponent} from "../title-part/title-part.component";

@Component({
    selector: 'app-messages-list',
    templateUrl: './messages-list.component.html',
    styleUrls: ['./messages-list.component.scss'],
    imports: [
        DatePipe,
        IonicModule,
        TitlePartComponent
    ]
})
export class MessagesListComponent {
    private authService = inject(AuthManageService);

    messages = input.required<GetMessageDto[]>();
    currentUser = Number(jwtDecode<any>(this.authService.getToken()).UserId);
}
