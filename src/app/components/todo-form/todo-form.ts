import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css',
})
export class TodoForm {
  newTodo = '';
  @Output() todoAdded = new EventEmitter<string>();

  addTodo() {
    if (this.newTodo.trim()) {
      this.todoAdded.emit(this.newTodo);
      this.newTodo = '';
    }
  }
}
