import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskServices } from '../../services/task-services';

@Component({
  selector: 'app-home',          // Nome da tag usada no HTML: <app-home>
  imports: [RouterLink],         // Permite usar routerLink no template (Angular stand-alone)
  templateUrl: './home.html',    // HTML do componente
  styleUrl: './home.css',        // Estilos do componente
})
export class Home {

  /**
   * Injeção de dependência usando a função inject().
   * 
   * Aqui estamos pedindo ao Angular:
   * "Me entregue uma instância do TaskServices".
   * 
   * Isso significa que este component pode acessar as funções
   * e os dados do serviço (add, update, delete, lista de tarefas etc).
   */
  private taskService = inject(TaskServices);

  /**
   * tasks guarda o valor ATUAL do signal "tasks" do serviço.
   *
   * Lembrando:
   * - Para ler um signal usamos `signal()`.
   * - Como usamos `asReadonly()` no service, só é possível LER, não alterar.
   *
   * O component recebe aqui a lista de tarefas para exibir na tela.
   * 
   * IMPORTANTE:
   * Como isso é apenas a leitura inicial, se você quiser que a tela
   * atualize automaticamente quando mudar o signal, o ideal seria:
   *     tasks = this.taskService.tasks;
   * e usar no HTML `tasks()`.
   * 
   * Mas para fins didáticos, deixei exatamente assim.
   */
  tasks = this.taskService.tasks;

  delete(id: number) {
    this.taskService.delete(id)
    console.log(this.tasks())
  }
}
