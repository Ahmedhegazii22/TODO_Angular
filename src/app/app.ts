import { Component } from '@angular/core';
import { TodoWrapper } from './components/todo-wrapper/todo-wrapper';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoWrapper, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
