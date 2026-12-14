import { Service } from '@angular/core';
import { Admin } from '../pages/admin/admin';
import { retry } from 'rxjs';
import { JsonPipe } from '@angular/common';

export interface User{
    username: string;
    role: string;
}
@Service()
export class Auth {
    private users=[
        {
            username: 'Admin',
            password: 'Admin123',
            role: 'ADMIN'
        },
        {
            username: 'John',
            password: 'John123',
            role: 'USER'
        }
    ];
    login(userName:string, password: string): boolean{
        const user = this.users.find(
            x => x.username === userName &&
            x.password === password
        );
        if(user){
            localStorage.setItem(
                'user',
                JSON.stringify({
                    userName: user.username,
                    role: user.role
                })
            );
            return true
        }
        return false;

    }
    logout():void{
        localStorage.removeItem('user');
    }
    isLoggedIn():boolean{
        return !!localStorage.getItem('user');
    }
    getUser(): User | null{
        const data = localStorage.getItem('user');
        return data ? JSON.parse(data): null
    }
}
