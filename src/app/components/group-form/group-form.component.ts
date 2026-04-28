import {Component, inject, input, OnInit, output, signal} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {IonicModule, LoadingController, ToastController} from "@ionic/angular";
import {
    CreateGroupDto,
    CreateUserGroupDto,
    FriendsService,
    GetFriendDto,
    GetGroupDto,
    GroupsService
} from "../../services/api";
import {firstValueFrom} from "rxjs";

@Component({
    selector: 'app-group-form',
    templateUrl: './group-form.component.html',
    styleUrls: ['./group-form.component.scss'],
    imports: [
        FormsModule,
        ReactiveFormsModule,
        IonicModule
    ]
})
export class GroupFormComponent implements OnInit {
    private friendsServices = inject(FriendsService);
    private groupsServices = inject(GroupsService);
    private loadCtrl = inject(LoadingController);
    private toastCtrl = inject(ToastController);

    friends = signal<GetFriendDto[]>([]);
    newGroup = output<GetGroupDto>();

    groupForm: FormGroup = new FormGroup({
        label: new FormControl<string>(null, [Validators.required]),
        userGroups: new FormControl<CreateUserGroupDto[]>(null, [Validators.required]),
    });

    async ngOnInit() {
        const loading = await this.loadCtrl.create({
            message: 'Chargement...',
            spinner: 'lines-sharp-small'
        });
        await loading.present();

        try {
            const friends = await firstValueFrom(this.friendsServices.getAllFriendsEndpoint());
            this.friends.set(friends);
        } catch {
            const toast = await this.toastCtrl.create({
                message: 'Impossible d\'afficher les amis du joueur',
                duration: 2000,
                color: 'danger'
            });
            await toast.present();
        }
        await loading.dismiss();
    }

    selectFriends(event: any, friendId: number) {
        const current = this.groupForm.value.userGroups || [];

        if (event.detail.checked) {
            this.groupForm.patchValue({
                userGroups: [...current, friendId]
            });
        } else {
            this.groupForm.patchValue({
                userGroups: current.filter((x: number) => x != friendId)
            });
        }
    }

    async createGroup() {
        if (this.groupForm.invalid) {
            this.groupForm.reset();

            const toast = await this.toastCtrl.create({
                message: 'Tous les champs doivent être saisis',
                duration: 2000,
                color: 'danger'
            });
            await toast.present();

            return;
        }

        const createGroupDto: CreateGroupDto = {
            label: this.groupForm.value.label,
            userGroups: this.groupForm.value.userGroups.map((x: number) => ({
                userId: x
            }))
        };

        try {
            const group = await firstValueFrom(this.groupsServices.createGroupEndpoint(createGroupDto));
            this.newGroup.emit(group);
            const toast = await this.toastCtrl.create({
                message: 'Le groupe a été crée',
                duration: 2000,
                color: 'success'
            });
            await toast.present();
        } catch (e) {
            const toast = await this.toastCtrl.create({
                message: 'Impossible de créer le groupe',
                duration: 2000,
                color: 'danger'
            });
            await toast.present();
        }
    }
}
