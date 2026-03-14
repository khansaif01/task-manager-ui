import { Component, Input } from '@angular/core';
import { Task, TaskService } from '../services/task';  // Add this import
@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [],
  templateUrl: './task-board.html',
  styleUrl: './task-board.scss',
})
export class TaskBoard {
 tasks$: any;
 constructor(private taskService: TaskService) {
    this.tasks$ = this.taskService.tasks$;  // Fetch tasks from service
  }
}
