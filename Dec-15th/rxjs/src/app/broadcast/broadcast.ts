import { Component } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-broadcast',
  imports: [],
  templateUrl: './broadcast.html',
  styleUrl: './broadcast.css'
})
export class Broadcast {

  // startObservable() {

  //   let subject = new Subject<number>();

  //   subject.subscribe(value => {
  //     console.log('Subscriber 1:', value);
  //   });

  //   subject.subscribe(value => {
  //     console.log('Subscriber 2:', value);
  //   });

  //   subject.next(10);
  //   subject.next(20);
  //   subject.next(30);

  //   subject.complete();

  // }

  startObservable() {

    let subject = new Subject<number>();

    subject.subscribe(value => {
      console.log('Subscriber 1:', value);
    });

   

    subject.next(10);
    subject.next(20);
     subject.subscribe(value => {
      console.log('Subscriber 2:', value);
    });
    subject.next(30);

    subject.complete();

  }

}