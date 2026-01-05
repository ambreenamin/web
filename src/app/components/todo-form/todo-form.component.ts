import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.css']
})
export class TodoFormComponent implements OnInit {
  @Input() todo: Todo | null = null;
  @Output() submit = new EventEmitter<Todo>();
  @Output() cancel = new EventEmitter<void>();

  todoForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.todoForm = this.fb.group({
      title: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100)
      ]),
      description: new FormControl('', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(500)
      ]),
      priority: new FormControl('medium', [Validators.required]),
      dueDate: new FormControl(''),
      completed: new FormControl(false)
    });
  }

  ngOnInit(): void {
    if (this.todo) {
      this.todoForm.patchValue({
        title: this.todo.title,
        description: this.todo.description,
        priority: this.todo.priority,
        dueDate: this.todo.dueDate ? this.formatDateForInput(this.todo.dueDate) : '',
        completed: this.todo.completed
      });
    }
  }

  get title() {
    return this.todoForm.get('title');
  }

  get description() {
    return this.todoForm.get('description');
  }

  get priority() {
    return this.todoForm.get('priority');
  }

  get dueDate() {
    return this.todoForm.get('dueDate');
  }

  onSubmit(): void {
    if (this.todoForm.valid) {
      const formValue = this.todoForm.value;
      const todoData: Omit<Todo, 'id' | 'createdAt'> = {
        title: formValue.title,
        description: formValue.description,
        priority: formValue.priority,
        completed: formValue.completed,
        dueDate: formValue.dueDate ? new Date(formValue.dueDate) : undefined
      };

      if (this.todo) {
        // For edit, we need to include id and createdAt
        const updatedTodo: Todo = {
          ...this.todo,
          ...todoData
        };
        this.submit.emit(updatedTodo);
      } else {
        // For create, the service will add id and createdAt
        this.submit.emit(todoData as any);
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  private formatDateForInput(date: Date | string): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private markFormGroupTouched(): void {
    Object.keys(this.todoForm.controls).forEach(key => {
      const control = this.todoForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(controlName: string): string {
    const control = this.todoForm.get(controlName);
    if (control?.hasError('required')) {
      return `${controlName.charAt(0).toUpperCase() + controlName.slice(1)} is required`;
    }
    if (control?.hasError('minlength')) {
      const requiredLength = control.errors?.['minlength'].requiredLength;
      return `${controlName.charAt(0).toUpperCase() + controlName.slice(1)} must be at least ${requiredLength} characters`;
    }
    if (control?.hasError('maxlength')) {
      const requiredLength = control.errors?.['maxlength'].requiredLength;
      return `${controlName.charAt(0).toUpperCase() + controlName.slice(1)} must be at most ${requiredLength} characters`;
    }
    return '';
  }
}

