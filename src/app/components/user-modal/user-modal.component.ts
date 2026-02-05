import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-modal.component.html',
  styleUrls: ['./user-modal.component.scss']
})
export class UserModalComponent implements OnInit {
  @Input() user: User | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<User>();

  formData: User = {
    id: 0,
    name: '',
    username: '',
    email: '',
    phone: '',
    website: '',
    company: {
      name: '',
      catchPhrase: '',
      bs: ''
    }
  };

  errors: { [key: string]: string } = {};

  ngOnInit(): void {
    if (this.user) {
      this.formData = { ...this.user };
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }

  onClose(): void {
    this.close.emit();
  }

  validateForm(): boolean {
    this.errors = {};
    let isValid = true;

    if (!this.formData.name.trim()) {
      this.errors['name'] = 'Name is required';
      isValid = false;
    }

    if (!this.formData.username.trim()) {
      this.errors['username'] = 'Username is required';
      isValid = false;
    }

    if (!this.formData.email.trim()) {
      this.errors['email'] = 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formData.email)) {
      this.errors['email'] = 'Invalid email format';
      isValid = false;
    }

    return isValid;
  }

  onSubmit(): void {
    if (this.validateForm()) {
      this.save.emit(this.formData);
    }
  }
}
