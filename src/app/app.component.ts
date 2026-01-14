import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { TaskListComponent } from './component/task_list/task_list.component';
import { NavComponent } from './component/nav/nav.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskListComponent, NavComponent],
  templateUrl: `app.html`
})
export class AppComponent {}

