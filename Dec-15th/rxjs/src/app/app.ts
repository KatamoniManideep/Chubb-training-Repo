import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Timer } from './timer/timer';
import { Exercises } from './exercises/exercises';
import { Broadcast } from './broadcast/broadcast';
import { Notify } from './notify/notify';
import { ToDo } from './to-do/to-do';

@Component({
  imports: [RouterOutlet,Timer,Exercises,Broadcast,Notify,ToDo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('rxjs');
}
