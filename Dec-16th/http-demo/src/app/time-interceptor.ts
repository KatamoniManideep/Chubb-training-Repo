import { HttpInterceptorFn,HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const timeInterceptor: HttpInterceptorFn = (req, next) => {
  const startTime = Date.now();

  return next(req).pipe(
    tap(event=>{
      if(event instanceof HttpResponse){
        const duration=Date.now()-startTime;
        console.log(`${req.method} ${req.url} completed in ${duration} ms`);
      }
    })
  );
};
