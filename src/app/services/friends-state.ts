import {Injectable, signal} from '@angular/core';
import {GetFriendDto, GetFriendRequestDto} from "./api";

@Injectable({
    providedIn: 'root'
})

export class FriendsStateService {
    friends = signal<GetFriendDto[]>([]);
    requests = signal<GetFriendRequestDto[]>([]);

    setFriends(friends: GetFriendDto[]) {
        this.friends.set(friends);
    }

    setRequests(requests: GetFriendRequestDto[]) {
        this.requests.set(requests);
    }

    acceptRequest(request: GetFriendRequestDto) {
        this.requests.set(this.requests().filter(x => x.userId != request.userId));

        this.friends.set([
            ...this.friends(),
            {
                friendId: request.userId,
                username: request.username,
                score: request.score
            }
        ]);
    }

    removeFriend(friendId: number) {
        this.friends.set(this.friends().filter(x => x.friendId !== friendId));
    }

    removeRequest(friendId: number) {
        this.requests.set(this.requests().filter(x => x.userId !== friendId));
    }
}