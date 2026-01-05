# Angular To-Do List Application

A complete Angular web application demonstrating core Angular concepts, API integration, interceptors, reactive forms, and routing.

## Features

### Core Angular Concepts
- ✅ One-way data binding (interpolation, property binding)
- ✅ Two-way data binding (ngModel)
- ✅ Property & Event binding
- ✅ Directives (ngIf, ngFor, ngClass, ngStyle)

### Routing
- ✅ Multiple routes (home, detail, add, edit)
- ✅ Route parameters
- ✅ 404 Not Found page

### API Integration
- ✅ Angular Services with HttpClient
- ✅ GET, POST, PUT, DELETE operations
- ✅ Observable subscriptions
- ✅ HttpErrorResponse handling

### Advanced Features
- ✅ Interceptors (Auth, Logging, Loader)
- ✅ Reactive Forms (FormGroup, FormControl, Validators)
- ✅ Reusable Components (Header, Footer, Card, List)
- ✅ Environment files (dev/prod)

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

1. Start the development server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:4200
```

## Project Structure

```
src/
├── app/
│   ├── components/        # Reusable components
│   │   ├── header/
│   │   ├── footer/
│   │   ├── loader/
│   │   ├── todo-card/
│   │   ├── todo-list/
│   │   └── todo-form/
│   ├── pages/             # Page components
│   │   ├── home/
│   │   ├── todo-detail/
│   │   └── not-found/
│   ├── services/          # Angular services
│   │   ├── todo.service.ts
│   │   ├── auth.service.ts
│   │   └── loader.service.ts
│   ├── interceptors/      # HTTP interceptors
│   │   ├── auth.interceptor.ts
│   │   ├── logging.interceptor.ts
│   │   └── loader.interceptor.ts
│   ├── models/            # Data models
│   │   └── todo.model.ts
│   └── app-routing.module.ts
└── environments/          # Environment configs
    ├── environment.ts
    └── environment.prod.ts
```

## Usage

### Creating a Todo
1. Click "Add New Todo" button
2. Fill in the form (title and description are required)
3. Select priority and optional due date
4. Click "Create Todo"

### Editing a Todo
1. Click "Edit" button on any todo card
2. Modify the fields
3. Click "Update Todo"

### Viewing Todo Details
1. Click on a todo to view details
2. Or navigate to `/todo/:id`

### Marking as Complete
- Click "Mark Complete" button on any todo
- Or toggle from the detail page

### Deleting a Todo
1. Click "Delete" button
2. Confirm the deletion

## Technologies Used

- Angular 17
- TypeScript
- RxJS
- Angular Forms (Template-driven & Reactive)
- Angular Router
- Angular HttpClient

## Notes

- This application uses a mock API service (in-memory storage)
- Authentication is mocked with a simple token system
- All HTTP requests are intercepted for logging and loading states
- The application demonstrates best practices for Angular beginners

