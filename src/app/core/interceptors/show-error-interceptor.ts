import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { DialogService } from '../../shared/services/dialog.service';

export const showErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const dialog = inject(DialogService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 404) {
        dialog.show('Not Found', 'Try again with another params!', 'red');
      } else {
        dialog.show('Error', error.message, 'red');
      }
      return throwError(() => error);
    })
  );
};
