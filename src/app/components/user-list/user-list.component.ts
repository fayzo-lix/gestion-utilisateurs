import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserFormComponent } from '../user-form/user-form.component';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, UserFormComponent],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent {

  users: User[] = [];
  userToEdit: User | null = null;
  showForm: boolean = false;

  constructor(private userService: UserService) {
    this.userService.getUsers().subscribe(users => {
      this.users = users;
    });
  }

  editUser(user: User) {
    this.userToEdit = { ...user };
    this.showForm = true;
  }

  deleteUser(id: number) {
    if (confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
      this.userService.deleteUser(id);
    }
  }

  toggleForm() {
    this.userToEdit = null;
    this.showForm = !this.showForm;
  }

  onFormSubmitted() {
    this.showForm = false;
  }
}
