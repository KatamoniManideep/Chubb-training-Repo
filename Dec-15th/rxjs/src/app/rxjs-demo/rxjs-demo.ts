import { Component, signal } from '@angular/core';
import { interval, Observable,Subscription } from 'rxjs';
import { OnDestroy } from '@angular/core';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
// export class RxjsDemo {


  

//   let observable = new Observable<number>(subscriber => {

//     // SetTimeout has TWO parameters, 
//     // first is the callback function and 
//     // second is the time in milliseconds 

//     setTimeout(() => {
//       subscriber.next(10);
//     }, 1000); 
//     setTimeout(() => {
//       subscriber.next(20);
//     }, 2000);

//     setTimeout(() => {
//       subscriber.next(30);
//     }, 3000);

//     setTimeout(() => {
//       subscriber.next(40);
//       subscriber.complete();
//     }, 4000);

//   });

//   console.log('Step 2: Subscribing');

//   observable.subscribe(value => {
//     console.log('Received:', value);
//   });

//   console.log('Step 4: Finished');

// }

// startObservable() {

//   // let observable = new Observable<number>(subscriber => {

//   //   subscriber.next(10);
//   //   subscriber.next(20);
//   //    subscriber.error('Something went wrong');

//   //   subscriber.next(30);

//   //   subscriber.complete();

//   // });

//   let observable = new Observable<number>(subscriber => {

//     subscriber.next(1500);
//     subscriber.next(1550);
//     subscriber.next(1480);

//     subscriber.error('Connection to server lost');

//   });

//   observable.subscribe({

//     next: value => {
//       console.log('Received:', value);
//     },

//     error: err => {
//       console.log('Error:', err);
//     },

//     complete: () => {
//       console.log('Execution completed');
//     }

//   });

// }



//     subscription?: Subscription;

//   startObservable() {

//     this.stopObservable();

//     let observable = new Observable<number>(subscriber => {

//       let timer = setInterval(() => {

//         let temperature = Math.floor(Math.random() * 15) + 20;

//         subscriber.next(temperature);

//       }, 1000);

//       return () => {
//         clearInterval(timer); // SetInterval, ClearInterval, SetTimeout, ClearTimeout, SetImmediate, ClearImmediate, RequestAnimationFrame, CancelAnimationFrame
//         console.log('Sensor stopped');
//       };

//     });

//     this.subscription = observable.subscribe({

//       next: temperature => {
//         console.log('Temperature:', temperature);
//       },

//       error: err => {
//         console.log('Error:', err);
//       },

//       complete: () => {
//         console.log('Completed');
//       }

//     });

//   }

//   stopObservable() {

//     this.subscription?.unsubscribe();

//   }


// }

export class RxjsDemo implements OnDestroy {

  counter = signal(0);

  subscription?: Subscription;

  startCounter() {

    this.subscription?.unsubscribe();

    this.subscription = interval(1000).subscribe(value => {

      this.counter.set(value + 1);

      console.log('Counter:', this.counter());

    });

  }

  stopCounter() {

    this.subscription?.unsubscribe();

    console.log('Subscription stopped');

  }

  resetCounter() {

    this.stopCounter();

    this.counter.set(0);

  }

  // Home (100 images)      Todays Deals   About Us   Contact Us

  ngOnDestroy() { // Lifecycle hook called when the component is destroyed

    // unload all the 100 images and free up memory
    console.log('Component is being destroyed');

    this.stopCounter();

  }

}
  