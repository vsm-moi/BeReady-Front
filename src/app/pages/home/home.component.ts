import {Component, inject, OnInit, signal} from '@angular/core';
import {IonicModule, LoadingController, NavController, ToastController} from "@ionic/angular";
import {addIcons} from "ionicons";
import {personOutline, addOutline, settingsOutline, informationCircleOutline} from "ionicons/icons";
import {TitlePartComponent} from "../../components/title-part/title-part.component";
import {ChallengeCardComponent} from "../../components/challenge-card/challenge-card.component";
import {
    AchievementsService, CreateGroupDto,
    GetAchievementDto, GetGroupDetailsDto, GetGroupDto,
    GetRandomChallengeDto,
    GetUserChallengeDto,
    GetUserDetailsDto, GroupsService,
    RandomchallengesService,
    UsersService
} from "../../services/api";
import {firstValueFrom} from "rxjs";
import {SettingsOptionsComponent} from "../../components/settings-options/settings-options.component";
import {GenericUserInfoComponent} from "../../components/generic-user-info/generic-user-info.component";
import {
    ChallengesAccomplishedComponent
} from "../../components/challenges-accomplished/challenges-accomplished.component";
import {UserAchievementsComponent} from "../../components/user-achievements/user-achievements.component";
import {ModalComponent} from "../../components/modal/modal.component";
import {ProfilFormComponent} from "../../components/profil-form/profil-form.component";
import {PasswordFormComponent} from "../../components/password-form/password-form.component";
import {DesignationFormComponent} from "../../components/designation-form/designation-form.component";
import {GalleryComponent} from "../../components/gallery/gallery.component";
import {GroupsComponent} from "../../components/groups/groups.component";
import {GroupFormComponent} from "../../components/group-form/group-form.component";
import {GroupInfoComponent} from "../../components/group-info/group-info.component";
import {MessageComponent} from "../../components/message/message.component";
import {MessageFormComponent} from "../../components/message-form/message-form.component";

addIcons({
    'profile': personOutline,
    'add': addOutline,
    'settings': settingsOutline,
    'info': informationCircleOutline
});

type View = 'menu' | 'profile' | 'password' | 'designation' | 'gallery' | 'group';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    imports: [
        IonicModule,
        TitlePartComponent,
        ChallengeCardComponent,
        SettingsOptionsComponent,
        GenericUserInfoComponent,
        ChallengesAccomplishedComponent,
        UserAchievementsComponent,
        ModalComponent,
        ProfilFormComponent,
        PasswordFormComponent,
        PasswordFormComponent,
        DesignationFormComponent,
        GalleryComponent,
        GroupsComponent,
        GroupFormComponent,
        GroupInfoComponent,
        MessageComponent,
        MessageFormComponent,
    ]
})
export class HomeComponent implements OnInit {
    private randomChallengeService = inject(RandomchallengesService)
    private toastCtrl = inject(ToastController);
    private usersService = inject(UsersService);
    private loadCtrl = inject(LoadingController);
    private achievementsService = inject(AchievementsService);
    private groupsService = inject(GroupsService);
    private navCtrl = inject(NavController);

    randomChallenge = signal<GetRandomChallengeDto>({});
    user = signal<GetUserDetailsDto>({})
    userChallenge = signal<GetUserChallengeDto[]>([]);
    userAchievement = signal<GetAchievementDto[]>([])
    groups = signal<GetGroupDto[]>([])
    groupSelected = signal<GetGroupDetailsDto | null>(null);

    isModalOpen = false;
    isGroupModal = false;
    groupInfo = false;
    view: View = 'menu';

    setView(choice: View) {
        this.view = choice;
    }

    backToMenu() {
        this.view = 'menu';
    }

    async ngOnInit() {
        try {
            const randomChallenge = await firstValueFrom(this.randomChallengeService.generateRandomChallengeEndpoint());
            const groups = await firstValueFrom(this.groupsService.getAllGroupsEndpoint());
            this.randomChallenge.set(randomChallenge);
            this.groups.set(groups);
        } catch {
            const toast = await this.toastCtrl.create({
                message: 'Impossible de générer un défi aléatoire',
                duration: 2000,
                color: 'danger'
            });
            await toast.present();
        }
    }

    async setOpen(isOpen: boolean, profil: boolean) {
        if (isOpen) {
            const loading = await this.loadCtrl.create({
                message: 'Chargement...',
                spinner: 'lines-sharp-small'
            });
            await loading.present();

            if (profil) {
                this.isGroupModal = !profil;
                try {
                    const userInfo = await firstValueFrom(this.usersService.getUserDetailsEndpoint());
                    const userChallenge = await firstValueFrom(this.usersService.getAllUserChallengesEndpoint());
                    const userAchievement = await firstValueFrom((this.achievementsService.getUserAchievementsEndpoint()));

                    this.user.set(userInfo);
                    this.userChallenge.set(userChallenge);
                    this.userAchievement.set(userAchievement);
                } catch {
                    const toast = await this.toastCtrl.create({
                        message: 'Impossible de charger les données du joueur',
                        duration: 2000,
                        color: 'danger'
                    });
                    await toast.present();
                }
            } else {
                this.isGroupModal = !profil;
            }
            await loading.dismiss();
        }
        this.isModalOpen = isOpen;
    }

    async updateGroup(newGroup: GetGroupDto) {
        this.groups.update(x => [...x, newGroup])
        await this.setOpen(false, true);
    }

    async backToHome() {
        this.groupSelected.set(null);
        await this.navCtrl.navigateRoot('/home');
    }

    removeGroup(groupId: number) {
        this.groups.update(x => x.filter(g => g.id !== groupId));
    }
}