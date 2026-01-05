import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo.model';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  todos: Todo[] = [];
  showForm = false;
  editingTodo: Todo | null = null;
  errorMessage = '';

  constructor(
    private todoService: TodoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadTodos();
    this.checkRoute();
  }

  checkRoute(): void {
    const url = this.route.snapshot.url;
    if (url.length > 0 && (url[0].path === 'add' || url[0].path === 'edit')) {
      this.showForm = true;
      if (url[0].path === 'edit' && url[1]) {
        const id = +url[1].path;
        this.loadTodoForEdit(id);
      }
    }
  }

  loadTodos(): void {
    this.todoService.getTodos().subscribe({
      next: (todos) => {
        this.todos = todos;
        this.errorMessage = '';
      },
      error: (error: HttpErrorResponse) => {
        this.handleError(error);
      }
    });
  }

  loadTodoForEdit(id: number): void {
    this.todoService.getTodo(id).subscribe({
      next: (todo) => {
        this.editingTodo = todo;
        this.errorMessage = '';
      },
      error: (error: HttpErrorResponse) => {
        this.handleError(error);
        this.router.navigate(['/']);
      }
    });
  }

  onAddTodo(): void {
    this.showForm = true;
    this.editingTodo = null;
    this.router.navigate(['/add']);
  }

  onEditTodo(todo: Todo): void {
    this.editingTodo = todo;
    this.showForm = true;
    this.router.navigate(['/edit', todo.id]);
  }

  onDeleteTodo(id: number): void {
    if (confirm('Are you sure you want to delete this todo?')) {
      this.todoService.deleteTodo(id).subscribe({
        next: () => {
          this.loadTodos();
          this.errorMessage = '';
        },
        error: (error: HttpErrorResponse) => {
          this.handleError(error);
        }
      });
    }
  }

  onToggleComplete(todo: Todo): void {
    const updatedTodo = { ...todo, completed: !todo.completed };
    this.todoService.updateTodo(todo.id, updatedTodo).subscribe({
      next: () => {
        this.loadTodos();
        this.errorMessage = '';
      },
      error: (error: HttpErrorResponse) => {
        this.handleError(error);
      }
    });
  }

  onFormSubmit(todo: Todo | Omit<Todo, 'id' | 'createdAt'>): void {
    if (this.editingTodo && 'id' in todo) {
      // Update existing todo
      const updatedData: Partial<Todo> = {
        title: todo.title,
        description: todo.description,
        priority: todo.priority,
        completed: todo.completed,
        dueDate: todo.dueDate
      };
      this.todoService.updateTodo(this.editingTodo.id, updatedData).subscribe({
        next: () => {
          this.loadTodos();
          this.errorMessage = '';
          this.showForm = false;
          this.editingTodo = null;
          this.router.navigate(['/']);
        },
        error: (error: HttpErrorResponse) => {
          this.handleError(error);
        }
      });
    } else {
      // Create new todo
      const newTodo: Omit<Todo, 'id' | 'createdAt'> = {
        title: todo.title,
        description: todo.description,
        priority: todo.priority,
        completed: todo.completed,
        dueDate: todo.dueDate
      };
      this.todoService.createTodo(newTodo).subscribe({
        next: () => {
          this.loadTodos();
          this.errorMessage = '';
          this.showForm = false;
          this.router.navigate(['/']);
        },
        error: (error: HttpErrorResponse) => {
          this.handleError(error);
        }
      });
    }
  }

  onFormCancel(): void {
    this.showForm = false;
    this.editingTodo = null;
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

