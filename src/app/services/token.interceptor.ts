import { Injectable, Injector } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from './auth.service';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  private authService?: AuthService;

  constructor(private injector: Injector) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    if (!this.authService) {
      this.authService = this.injector.get(AuthService);
    }

    const token = this.authService.getToken();

    if (token) {
      req = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` },
      });
    }

    return next
      .handle(req)
      .pipe
      // catchError((error: HttpErrorResponse) => {
      // if (error.status === 401 && !req.url.includes('/auth/')) {
      //   return this.authService!.refreshToken().pipe(
      //     switchMap(() => {
      //       const newToken = this.authService!.getToken();
      //       const newReq = req.clone({
      //         setHeaders: { Authorization: `Bearer ${newToken}` },
      //       });
      //       return next.handle(newReq);
      //     })
      //   );
      // }
      // return throwError(() => error);
      // })
      ();
  }
}

// import { Injectable } from '@angular/core';
// import {
//   HttpInterceptor,
//   HttpRequest,
//   HttpHandler,
//   HttpEvent,
//   HttpErrorResponse,
// } from '@angular/common/http';
// import { Observable, throwError } from 'rxjs';
// import { catchError, switchMap } from 'rxjs/operators';
// import { AuthService } from './auth.service';

// @Injectable()
// export class TokenInterceptor implements HttpInterceptor {
//   constructor(private authService: AuthService) {}

//   intercept(
//     req: HttpRequest<any>,
//     next: HttpHandler
//   ): Observable<HttpEvent<any>> {
//     const token = this.authService.getToken();

//     if (token) {
//       req = req.clone({
//         setHeaders: { Authorization: `Bearer ${token}` },
//       });
//     }

//     return next.handle(req).pipe(
//       catchError((error: HttpErrorResponse) => {
//         if (error.status === 401 && !req.url.includes('/auth/')) {
//           return this.authService.refreshToken().pipe(
//             switchMap(() => {
//               const newToken = this.authService.getToken();
//               const newReq = req.clone({
//                 setHeaders: { Authorization: `Bearer ${newToken}` },
//               });
//               console.log('what we want');
//               console.log(newReq);
//               return next.handle(newReq);
//             })
//           );
//         }
//         return throwError(error);
//       })
//     );
//   }
// }
