import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-asyncapp',
  templateUrl: './asyncapp.component.html',
  styleUrl: './asyncapp.component.css'
})

export class AsyncappComponent {

data:any;
scores:any;

testObservable2 = new Observable((observer)=>{
  observer.next([20,11,33,44,54,21,11]);
});

testObservable3 = new Observable(()=>{
  throw new Error('cannot proceed.......');
})

  testObservable = new Observable ((observer)=>{
    setTimeout(()=>observer.next('Hello World!') ,1000);
    setTimeout(()=>observer.next('Hello Namaste'),2000);
    setTimeout(()=>observer.next('Thanks Namaste'),3000);
    setTimeout(()=>observer.next('Hello India'),2000);

      observer.next("Hello Hello");


  });


  publish(): any {
    // this.testObservable.subscribe(callback function);
    // this.testObservable.subscribe( function myfunc{});
    this.testObservable.subscribe((data)=>{

      this.data = data;

        console.log(data);

    });
  }
  publish2() : any{

    this.testObservable2.subscribe((scores)=>{
      this.scores = scores;
      console.log(scores);
    })
    
  }

  publish3():any{
    this.testObservable3.subscribe({
      next:(data:any)=>{
        console.log('got data response',data);
      },
      error:(err:Error)=>{
        console.log('got error response',err.message);
      },
    });
  }
  
}