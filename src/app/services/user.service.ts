import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private users: User[] = [];
  private users$ = new BehaviorSubject<User[]>(this.users);

  private idCounter = 1;

  constructor() {}

  getUsers() {
    return this.users$.asObservable();
  }

  addUser(user: Omit<User, 'id'>) {
    const newUser: User = { id: this.idCounter++, ...user };
    this.users.push(newUser);
    this.users$.next(this.users);
  }

  updateUser(updatedUser: User) {
    const index = this.users.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      this.users[index] = updatedUser;
      this.users$.next(this.users);
    }
  }

  deleteUser(id: number) {
    this.users = this.users.filter(u => u.id !== id);
    this.users$.next(this.users);
  }

  getUserById(id: number): User | undefined {
    return this.users.find(u => u.id === id);
  }
}
