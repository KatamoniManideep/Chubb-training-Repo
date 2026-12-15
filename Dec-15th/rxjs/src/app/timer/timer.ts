import { Component, signal } from '@angular/core';
import { timer,interval, Observable,Subscription,of,from,filter } from 'rxjs';
import { OnDestroy } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-timer',
  styleUrl: './timer.css',
  templateUrl: './timer.html',
})
// export class Timer implements OnDestroy {

// //   counter = signal(10);

// //   subscription?: Subscription;

// //   startCounter() {

// //     this.subscription?.unsubscribe();

// //     this.subscription = interval(1000).subscribe(value => {
// // if (this.counter() > 0) {
// //         this.counter.update(value => value - 1);
// //       } else {
// //         this.stopCounter();
// //       }

// //     });

// //   }

// //   stopCounter() {

// //     this.subscription?.unsubscribe();

// //     console.log('Subscription stopped');

// //   }

// //   resetCounter() {

// //     this.stopCounter();

// //     this.counter.set(10);

// //   }

// //   // Home (100 images)      Todays Deals   About Us   Contact Us

// //   ngOnDestroy() { // Lifecycle hook called when the component is destroyed

// //     // unload all the 100 images and free up memory
// //     console.log('Component is being destroyed');

// //     this.stopCounter();

// //   }


// counter = signal(0);

//     subscription?: Subscription;

//     // startObservable() {

//     //   this.stopObservable();

//     //   let observable = of(10, 20, 30, 40); // next and complete will be called immediately after subscription

//     //   this.subscription = observable.subscribe({

//     //     next: value => {
//     //       console.log(value);
//     //       this.counter.set(value);
//     //     },

//     //     error: err => {
//     //       console.log('Error:', err);
//     //     },

//     //     complete: () => {
//     //       console.log('Completed');
//     //     }

//     //   });

//     // }

    

//     stopObservable() {

//       this.subscription?.unsubscribe();

//     }

//     ngOnDestroy() {

//       this.stopObservable();

//     }

// }

// 

export class Timer {

  subscription?: Subscription;

  startObservable() {

  // console.log('Started');

  // timer(5000).subscribe({

  //   next: value => console.log('Timer fired:', value),

  //   complete: () => console.log('Completed')

  // });

  this.stopObservable();

    console.log('Started');

    this.subscription = timer(3000, 1000).subscribe({

      next: value => console.log('Timer fired:', value), // incremented by 1 every second after the initial delay of 3 seconds

      error: err => console.log('Error:', err),

      complete: () => console.log('Completed')

    });

}

  stopObservable() {
    this.subscription?.unsubscribe();
  }

}