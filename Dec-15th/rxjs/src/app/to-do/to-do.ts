import { Component, OnDestroy } from '@angular/core';
import { Subject, Subscription } from 'rxjs';
import { BehaviorSubject } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-to-do',
  styleUrl: './to-do.css',
  templateUrl: './to-do.html',
})
export class ToDo implements OnDestroy{
  

  notifications= new BehaviorSubject<number>(0);

  user1?: Subscription;
  user2?: Subscription;

  subscriberUser1(){
    this.user1?.unsubscribe();

    this.user1=this.notifications.subscribe(message=>{
      console.log('User 1:',message);
    });
  }

  subscriberUser2(){
    this.user2?.unsubscribe();

    this.user2=this.notifications.subscribe(message=>{
      console.log('User 2:',message);
    });
  }

  Add(){
    
    this.notifications.next(this.notifications.value + 1);
  }

  Sub(){
    if(this.notifications)
    this.notifications.next(this.notifications.value - 1);

  }

  unsubscribeUser1(){
    this.user1?.unsubscribe();
  }

  unsubscribeUser2(){
    this.user2?.unsubscribe();
  }

  ngOnDestroy() {
    this.user1?.unsubscribe();
    this.user2?.unsubscribe();
    this.notifications.next(0);
}

}
