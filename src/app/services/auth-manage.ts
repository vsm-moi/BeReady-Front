import {inject, Injectable} from '@angular/core';
import {firstValueFrom} from 'rxjs';
import {AuthService} from "./api";

@Injectable({
    providedIn: 'root',
})
export class AuthManageService {
    private loginService = inject(AuthService);

    async connectUser(username: string, password: string) {
        try {
            const loginDto = {username, password};
            const res = await firstValueFrom(this.loginService.loginEndpoint(loginDto));
            localStorage.setItem('jwt', res.token);
            return res;
        } catch (e) {
            console.error('Erreur login:', e);
            throw e;
        }
    }

    getToken(): string | null {
        return localStorage.getItem('jwt');
    }

    setToken(token: string) {
        localStorage.setItem('jwt', token);
    }

    logout() {
        localStorage.removeItem('jwt');
    }

}
