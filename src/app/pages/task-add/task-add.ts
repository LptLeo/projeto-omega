import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TaskServices } from '../../services/task-services';

@Component({
  // Nome da tag que será usada no HTML
  selector: 'app-task-add',

  // Permite usar RouterLink direto no template
  imports: [RouterLink],

  // HTML e CSS do component
  templateUrl: './task-add.html',
  styleUrl: './task-add.css',
})
export class TaskAdd {

  // Apenas um exemplo de variável privada
  private exemplo: string = ""

  // Injeção de dependência usando a função inject()
  // Aqui estamos dizendo: "Angular, me entregue uma instância do Router"
  private router = inject(Router);

  // Pega uma instância do service que gerencia tasks
  private taskService = inject(TaskServices);

  /**
   * Função chamada ao clicar no botão "Salvar".
   * Ela recebe o título da tarefa, verifica se não está vazio
   * e salva via service.
   */
  save(titulo: string) {

    // trim remove espaços do início e fim
    if (titulo.trim() != "") {

      // Chama o service para adicionar a nova task
      this.taskService.newTask(titulo);

      // Navega de volta para a home
      this.router.navigate(['/'])
    }
  }

  /**
   * 
   * completar a função para voltar para a página inicial
   */
  voltar() {
    // TODO: implementar navegação para a home
  }

}
