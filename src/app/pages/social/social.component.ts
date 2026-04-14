import {Component, inject, OnInit} from '@angular/core';
import {TitlePartComponent} from "../../components/title-part/title-part.component";
import {IonicModule, LoadingController} from "@ionic/angular";
import {FriendRequestComponent} from "../../components/friend-request/friend-request.component";
import {FriendsListComponent} from "../../components/friends/friends-list.component";
import {addIcons} from "ionicons";
import {addCircleOutline} from 'ionicons/icons';
import {SearchFriendComponent} from "../../components/search-friend/search-friend.component";
import {FriendsStateService} from "../../services/friends-state";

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
export class SocialComponent implements OnInit {
    private friendsState = inject(FriendsStateService);
    private loadCtrl = inject(LoadingController);

    async ngOnInit() {
        const loading = await this.loadCtrl.create({
            message: 'Chargement...',
            spinner: 'lines-sharp-small'
        });
        await loading.present();

        await this.friendsState.fetchFriendsRequest();
        await this.friendsState.fetchFriends();

        await loading.dismiss();
    }

    async ionViewWillEnter() {
        const loading = await this.loadCtrl.create({
            message: 'Chargement...',
            spinner: 'lines-sharp-small'
        });
        await loading.present();

        await this.friendsState.fetchFriendsRequest();
        await this.friendsState.fetchFriends();

        await loading.dismiss();
    }
}