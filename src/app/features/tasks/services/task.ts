import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Task {
  title: string;
  description: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private _tasks$ = new BehaviorSubject<Task[]>([]);
  tasks$ = this._tasks$.asObservable();

  addTask(task: Task) {
    this._tasks$.next([...this._tasks$.value, task]);
  }
}