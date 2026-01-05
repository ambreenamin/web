import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo.model';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-todo-detail',
  templateUrl: './todo-detail.component.html',
  styleUrls: ['./todo-detail.component.css']
})
export class TodoDetailComponent implements OnInit {
  todo: Todo | null = null;
  errorMessage = '';
  todoId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private todoService: TodoService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.todoId = +params['id'];
      this.loadTodo();
    });
  }

  loadTodo(): void {
    this.todoService.getTodo(this.todoId).subscribe({
      next: (todo) => {
        this.todo = todo;
        this.errorMessage = '';
      },
      error: (error: HttpErrorResponse) => {
        this.handleError(error);
      }
    });
  }

  getPriorityColor(): string {
    if (!this.todo) return '#95a5a6';
    switch (this.todo.priority) {
      case 'high':
        return '#e74c3c';
      case 'medium':
        return '#f39c12';
      case 'low':
        return '#27ae60';
      default:
        return '#95a5a6';
    }
  }

  onEdit(): void {
    if (this.todo) {
      this.router.navigate(['/edit', this.todo.id]);
    }
  }

  onDelete(): void {
    if (this.todo && confirm('Are you sure you want to delete this todo?')) {
      this.todoService.deleteTodo(this.todo.id).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (error: HttpErrorResponse) => {
          this.handleError(error);
        }
      });
    }
  }

  onToggleComplete(): void {
    if (this.todo) {
      const updatedTodo = { ...this.todo, completed: !this.todo.completed };
      this.todoService.updateTodo(this.todo.id, updatedTodo).subscribe({
        next: (todo) => {
          this.todo = todo;
          this.errorMessage = '';
        },
        error: (error: HttpErrorResponse) => {
          this.handleError(error);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  private handleError(error: HttpErrorResponse): void {
    if (error.error instanceof ErrorEvent) {
      this.errorMessage = `Error: ${error.error.message}`;
    } else {
      this.errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.error('Error:', this.errorMessage);
  }
}
