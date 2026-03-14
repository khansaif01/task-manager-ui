import { Component } from '@angular/core';
import { Task, TaskService } from '../services/task';
import { TaskForm } from "../task-form/task-form";
import { TaskCard } from "../../../shared/components/task-card/task-card";
import { CommonModule } from '@angular/common';  // Add this import
@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskForm, TaskCard, CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {

  tasks$: any;

  constructor(private taskService: TaskService) {
    this.tasks$ = this.taskService.tasks$;
  }
}
