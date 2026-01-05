import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent {
  @Input() todos: Todo[] = [];
  @Output() edit = new EventEmitter<Todo>();
  @Output() delete = new EventEmitter<number>();
  @Output() toggleComplete = new EventEmitter<Todo>();

  onEdit(todo: Todo): void {
    this.edit.emit(todo);
  }

  onDelete(id: number): void {
    this.delete.emit(id);
  }

  onToggleComplete(todo: Todo): void {
    this.toggleComplete.emit(todo);
  }
}

