import { Component, signal } from '@angular/core';
import { timer,interval, Observable,Subscription,of,from,map, filter } from 'rxjs';
import { OnDestroy } from '@angular/core';
import { take } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-exercises',
  styleUrl: './exercises.css',
  templateUrl: './exercises.html',
})
export class Exercises {

  subscription?:Subscription;
  //1.

  // startObservable(){
  //   of(1,2,3,4,5).pipe(
  //     map(num=>num*num)
  //   ).subscribe(value=>
  //     console.log(value)
  //   );
  // }

  //2.

  // startObservable(){
  //   of(10000,70000,35000,55000,67000,49000).pipe(
  //     filter(num=>num>50000)
  //   ).subscribe(value=>console.log(value))
  // }

  //3.

  // startObservable(){

  //   interval(1000).pipe(
  //     take(10)
  //   ).subscribe(value=>console.log(value))
  // }

  //4.

  // startObservable(){
    

  //   interval(1000).pipe(
  //     map(value=>(value+1)*5),
  //     take(10)
  //   ).subscribe(value=>console.log(value))
  // }

  //5.

  startObservable(){
    interval(1000).pipe(
      filter(value=>value%2==0),
      map(value=>value*value),
      take(5)
    ).subscribe(value=>console.log(value))
  }

}
