import { Component } from '@angular/core';
import { Task, TaskService } from '../services/task';
import { FormsModule } from '@angular/forms';  // Add this import

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],  // Add this to the imports array
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm {
title = ''
  description = ''

  constructor(private taskService: TaskService) {}

  addTask() {

    const task = {
      title: this.title,
      description: this.description,
      completed: false
    }

    this.taskService.addTask(task)

    this.title = ''
    this.description = ''

  }
}
