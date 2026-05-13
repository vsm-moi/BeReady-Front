import {Injectable, signal} from "@angular/core";
import {GetMessageDto} from "./api";
import * as signalR from '@microsoft/signalr';

@Injectable({
    providedIn: 'root'
})

export class ChatService {
    private hubConnection!: signalR.HubConnection;

    messages = signal<GetMessageDto[]>([]);

    async connect(groupId: number) {
        if (this.hubConnection) return;

        this.hubConnection = new signalR.HubConnectionBuilder()
            .withUrl(`http://localhost:5235/groupHub?groupId=${groupId}`)
            .withAutomaticReconnect()
            .build();

        await this.hubConnection.start();

        this.hubConnection.on(
            'ReceiveMessage',
            (message: GetMessageDto) => {

                this.messages.update(messages => [
                    ...messages,
                    message
                ]);
            }
        );
    }

    async disconnect() {
        if (this.hubConnection) {
            await this.hubConnection.stop();
            this.hubConnection = undefined!;
        }
    }

    setMessages(messages: GetMessageDto[]) {
        this.messages.set(messages);
    }
}