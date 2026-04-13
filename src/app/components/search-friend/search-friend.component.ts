import {Component, inject, OnInit, signal} from '@angular/core';
import {IonicModule, LoadingController, ToastController} from "@ionic/angular";
import {FriendsService, GetUserDto, UsersService} from "../../services/api";
import {firstValueFrom} from "rxjs";
import {FormsModule} from "@angular/forms";

@Component({
    selector: 'app-search-friend',
    templateUrl: './search-friend.component.html',
    styleUrls: ['./search-friend.component.scss'],
    imports: [
        IonicModule,
        FormsModule
    ]
})
export class SearchFriendComponent implements OnInit {
    private loadCtrl = inject(LoadingController);
    private usersService = inject(UsersService);
    private toastCtrl = inject(ToastController);
    private friendsService = inject(FriendsService);

    users = signal<GetUserDto[]>([]);
    results = signal<GetUserDto[]>([]);
    isActive = signal<boolean>(false);

    query = ''; // ngModel binding

    async ngOnInit() {
        const loading = await this.loadCtrl.create({
            message: 'Chargement...',
            spinner: 'lines-sharp-small'
        });
        await loading.present();
        await this.fetchUsers();
        await loading.dismiss();
    }

    async fetchUsers() {
        try {
            const users = await firstValueFrom(this.usersService.getAllUsersEndpoint());
            this.users.set(users);
        } catch (e) {
            const toast = await this.toastCtrl.create({
                message: 'Impossible de charger les joueurs',
                duration: 2000,
                color: 'primary'
            });
            await toast.present();
        }
    }

    filterUsers() {
        const q = this.query.toLowerCase();
        this.isActive.set(!!q);
        this.results.set(
            this.users().filter(u => u.username.toLowerCase().includes(q))
        );
    }

    resetSearch() {
        this.query = '';
        this.results.set([]);
        this.isActive.set(false);
    }

    onBlur() {
        if (!this.query) {
            this.isActive.set(false);
        }
    }

    async addFriend(id: number) {
        try {
            await firstValueFrom(this.friendsService.sendFriendRequestEndpoint(id));
            const toast = await this.toastCtrl.create({
                message: 'Demande d\'amis envoyée',
                duration: 2000,
                color: 'success'
            });
            await toast.present();
        } catch (e) {
            const toast = await this.toastCtrl.create({
                message: 'Vous êtes déjà ami avec cette personne',
                duration: 2000,
                color: 'danger'
            });
            await toast.present();
        }
    }
}