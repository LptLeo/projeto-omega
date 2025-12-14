import { Component, inject } from '@angular/core';
import { TaskServices } from '../../services/task-services';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-task',
  imports: [FormsModule],
  templateUrl: './edit-task.html',
  styleUrl: './edit-task.css',
})
export class EditTask {
  private taskService = inject(TaskServices);
  private tasks = this.taskService.getTarefas();
  constructor(private activeRoute: ActivatedRoute, private route: Router) { }

  taskInput: string = "";

  id: number = 0;

  ngOnInit(): void {
    const idParam = this.activeRoute.snapshot.paramMap.get('id')

    if (idParam) {
      this.id = parseInt(idParam)
      this.taskInput = this.tasks[this.id]
    }
  }

  update(content: string) {
    this.taskService.update(this.id, content);
    this.route.navigate(["/"])
  }

  voltar() {
    this.taskService.voltar();
  }
}
