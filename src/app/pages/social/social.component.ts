import {Component} from '@angular/core';
import {TitlePartComponent} from "../../components/title-part/title-part.component";
import {IonicModule} from "@ionic/angular";
import {FriendRequestComponent} from "../../components/friend-request/friend-request.component";
import {FriendsListComponent} from "../../components/friends/friends-list.component";
import {addIcons} from "ionicons";
import {addCircleOutline} from 'ionicons/icons';
import {SearchFriendComponent} from "../../components/search-friend/search-friend.component";

addIcons({
    "send": addCircleOutline
})

@Component({
    selector: 'app-social',
    templateUrl: './social.component.html',
    styleUrls: ['./social.component.scss'],
    imports: [
        TitlePartComponent,
        IonicModule,
        FriendRequestComponent,
        FriendsListComponent,
        SearchFriendComponent
    ]
})
export class SocialComponent {

}