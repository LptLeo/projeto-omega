import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root', // Diz ao Angular que esse service será único e global
})
export class TaskServices {
  router = inject(Router)

  /**
   * signal<string[]> é um sinal que guarda um array de strings.
   * Ele é reativo: quando muda, os components também mudam.
   *
   * Aqui estamos iniciando com 3 tarefas de exemplo.
   */
  private taskSignal = signal<string[]>([
    'Tarefa 1',
    'Tarefa 2',
    'Tarefa 3'
  ]);

  /**
   * asReadonly() expõe o signal somente para leitura,
   * impedindo que outros components alterem diretamente.
   * Isso garante mais segurança e organização no código.
   */
  readonly tasks = this.taskSignal.asReadonly();

  /**
   * Adiciona uma nova tarefa no array de tarefas.
   * O update recebe o valor atual e devolve o valor novo.
   */
  newTask(novaTarefa: string) {
    this.taskSignal.update(tasks => [...tasks, novaTarefa]);
  }

  /**
   * Retorna a lista atual de tarefas.
   * Lembrando: para ler um signal usamos taskSignal()
   */
  getTarefas(): string[] {
    return this.taskSignal();
  }

  /**
   * Exercício: atualizar uma tarefa existente
   * id = posição no array
   * novaDescricao = novo texto da tarefa
   *
   * (os alunos devem implementar)
   */
  update(id: number, novaDescricao: string) {
    // TODO: implementar lógica de atualizar a tarefa
    this.taskSignal.update(tasks => {
      const newList = [...tasks];
      newList[id] = novaDescricao;
      return newList;
    })
  }

  /**
   * Exercício: deletar uma tarefa pelo índice
   */
  delete(id: number) {
    // TODO: implementar lógica de deletar a tarefa
    this.taskSignal.update(tasks => {
      return tasks.filter((item, index) => index !== id);
    })
  }

  save(titulo: string) {
    // trim remove espaços do início e fim
    if (titulo.trim() != "") {

      // Chama o service para adicionar a nova task
      this.newTask(titulo);

      // Navega de volta para a home
      this.router.navigate(['/'])
    }
  }

  voltar() {
    this.router.navigate(["/"]);
  }
}
