import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, of, delay } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Todo } from '../models/todo.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private apiUrl = `${environment.apiUrl}/todos`;
  private todos: Todo[] = [];
  private nextId = 1;

  constructor(private http: HttpClient) {
    // Initialize with some mock data
    this.initializeMockData();
  }

  private initializeMockData(): void {
    const mockTodos: Todo[] = [
      {
        id: 1,
        title: 'Learn Angular',
        description: 'Complete Angular tutorial',
        completed: false,
        priority: 'high',
        dueDate: new Date('2024-12-25'),
        createdAt: new Date('2024-12-20')
      },
      {
        id: 2,
        title: 'Build Todo App',
        description: 'Create a complete todo application',
        completed: false,
        priority: 'medium',
        dueDate: new Date('2024-12-30'),
        createdAt: new Date('2024-12-20')
      }
    ];
    this.todos = mockTodos;
    this.nextId = 3;
  }

  // GET all todos
  getTodos(): Observable<Todo[]> {
    // Simulate API call with delay
    return of([...this.todos]).pipe(
      delay(500),
      catchError(this.handleError)
    );
  }

  // GET single todo by id
  getTodo(id: number): Observable<Todo> {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      return of({ ...todo }).pipe(
        delay(300),
        catchError(this.handleError)
      );
    }
    return throwError(() => new Error(`Todo with id ${id} not found`));
  }

  // POST create new todo
  createTodo(todo: Omit<Todo, 'id' | 'createdAt'>): Observable<Todo> {
    const newTodo: Todo = {
      ...todo,
      id: this.nextId++,
      createdAt: new Date()
    };
    this.todos.push(newTodo);
    return of({ ...newTodo }).pipe(
      delay(400),
      catchError(this.handleError)
    );
  }

  // PUT update existing todo
  updateTodo(id: number, todo: Partial<Todo>): Observable<Todo> {
    const index = this.todos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.todos[index] = { ...this.todos[index], ...todo };
      return of({ ...this.todos[index] }).pipe(
        delay(400),
        catchError(this.handleError)
      );
    }
    return throwError(() => new Error(`Todo with id ${id} not found`));
  }

  // DELETE todo
  deleteTodo(id: number): Observable<void> {
    const index = this.todos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.todos.splice(index, 1);
      return of(undefined).pipe(
        delay(300),
        catchError(this.handleError)
      );
    }
    return throwError(() => new Error(`Todo with id ${id} not found`));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

