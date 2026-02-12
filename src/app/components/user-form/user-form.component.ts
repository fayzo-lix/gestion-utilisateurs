import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent {

  @Input() userToEdit: User | null = null; // utilisateur à modifier
  @Output() formSubmitted = new EventEmitter<void>();

  nom: string = '';
  email: string = '';
  age: number | null = null;

  constructor(private userService: UserService) {}

  ngOnChanges() {
    if (this.userToEdit) {
      this.nom = this.userToEdit.nom;
      this.email = this.userToEdit.email;
      this.age = this.userToEdit.age;
    } else {
      this.nom = '';
      this.email = '';
      this.age = null;
    }
  }

  submit() {
    if (!this.nom || !this.email || !this.age) {
      alert('Tous les champs sont obligatoires !');
      return;
    }

    if (this.userToEdit) {
      this.userService.updateUser({
        id: this.userToEdit.id,
        nom: this.nom,
        email: this.email,
        age: this.age
      });
    } else {
      this.userService.addUser({ nom: this.nom, email: this.email, age: this.age });
    }

    this.nom = '';
    this.email = '';
    this.age = null;
    this.formSubmitted.emit();
  }
}
