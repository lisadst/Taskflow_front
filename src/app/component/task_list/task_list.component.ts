import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: 'task_list.component.html'
})

export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  newTask: Partial<Task> = { title: '', description: '' };
 

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.taskService.getTasks().subscribe({
      next: data => this.tasks = data,
      error: err => console.error('Erreur chargement tâches', err)
    });
  }
  private loadTasks() {
    this.taskService.getTasks().subscribe({
      next: data => this.tasks = data,
      error: err => console.error('Erreur chargement tâches', err)
    });
  }

  createNewTask(): void{
    (this.taskService as any).createTask(this.newTask, 1)
      .subscribe({
        next: () => {
          console.log('Tâche ajoutée !');
          this.newTask = { title: '', description: '' };
          this.loadTasks();
        },
        error: (err: any) => console.error('Erreur création tâche', err)
      });
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe(() => {
      console.log("Tâche supprimée !");
      this.taskService.getTasks().subscribe(data => this.tasks = data);
    });
  }

  updateTaskStatut(taskId: number, statut: String){
    this.taskService.updateTaskStatut(taskId, statut).subscribe(() => {
      console.log("Statut mis à jour!")
      this.taskService.getTasks().subscribe(data => this.tasks = data);
    })

  }
}

