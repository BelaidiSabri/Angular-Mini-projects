import { Component, signal } from '@angular/core';

type Task={
  taskID:number;
  taskText:string
}

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.html',
  styleUrl: './todo.scss',
})
export class TodoComponent {
  tasks = signal<Task[]>([])
  private taskID = 0;
  addTask = (taskText:string,event?:Event)=>{
      event?.preventDefault();
      if(taskText){
        const newTask =  {taskID:this.taskID++,taskText:taskText}
        this.tasks.update(t=>[...t,newTask])
      }else{
        alert('enter a word please')
      }
  }
  deleteTask =(taskID:number)=>{
      this.tasks.update(t=>t.filter(t => t.taskID !=taskID))
  }
}
