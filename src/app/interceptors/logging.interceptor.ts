import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const startTime = Date.now();
    
    // Log request
    console.log('Request:', {
      url: req.url,
      method: req.method,
      headers: req.headers.keys()
    });

    return next.handle(req).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          const elapsed = Date.now() - startTime;
          console.log('Response:', {
            url: req.url,
            status: event.status,
            statusText: event.statusText,
            elapsedTime: `${elapsed}ms`
          });
        }
      })
    );
  }
}

