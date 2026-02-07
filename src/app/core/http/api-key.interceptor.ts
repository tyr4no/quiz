import { HttpInterceptorFn } from '@angular/common/http';

const REQRES_API_KEY = 'reqres_5cce1d7da40e462bac63b0b5ecc4d177';
const REQRES_BASE_URL = 'https://reqres.in/';

export const apiKeyInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(REQRES_BASE_URL)) {
    return next(req);
  }

  const alreadyHasHeader = req.headers.has('x-api-key');
  if (alreadyHasHeader) {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: {
        'x-api-key': REQRES_API_KEY,
      },
    }),
  );
};
