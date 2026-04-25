export * from './achievements.service';
import {AchievementsService} from './achievements.service';

export * from './auth.service';
import {AuthService} from './auth.service';

export * from './designations.service';
import {DesignationsService} from './designations.service';

export * from './friends.service';
import {FriendsService} from './friends.service';

export * from './groups.service';
import {GroupsService} from './groups.service';

export * from './messages.service';
import {MessagesService} from './messages.service';

export * from './overallranking.service';
import {OverallrankingService} from './overallranking.service';

export * from './posts.service';
import {PostsService} from './posts.service';

export * from './randomchallenges.service';
import {RandomchallengesService} from './randomchallenges.service';

export * from './users.service';
import {UsersService} from './users.service';

export const APIS = [AchievementsService, AuthService, DesignationsService, FriendsService, GroupsService, MessagesService, OverallrankingService, PostsService, RandomchallengesService, UsersService];
