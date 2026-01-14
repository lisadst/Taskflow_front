import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Task {
  id: number;
  title: string;
  description: string;
  statut: 'A_FAIRE' | 'EN_COURS' | 'TERMINE';
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'http://localhost:8080/api/tasks';

  constructor(private http: HttpClient) { }

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  createTask(task: Task, userId: number): Observable<Task>{
    return this.http.post<Task>(`${this.apiUrl}/create/${userId}`, task);
  }

  deleteTask(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  updateTaskStatut(taskId: number, statut: String){
    return this.http.put<Task>(`${this.apiUrl}/update-status/${taskId}`, statut);
  }

}

