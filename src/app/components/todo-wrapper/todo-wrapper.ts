import { Component } from '@angular/core';
import { TodoForm } from '../todo-form/todo-form';
import { TodoList } from '../todo-list/todo-list';

export interface Todo {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo-wrapper',
  standalone: true,
  imports: [TodoForm, TodoList],
  templateUrl: './todo-wrapper.html',
  styleUrl: './todo-wrapper.css',
})
export class TodoWrapper {
  todos: Todo[] = [];

  addTodo(todoText: string) {
    if (todoText.trim()) {
      this.todos.push({ text: todoText, completed: false });
    }
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
  }

  toggleComplete(index: number) {
    this.todos[index].completed = !this.todos[index].completed;
  }
}
