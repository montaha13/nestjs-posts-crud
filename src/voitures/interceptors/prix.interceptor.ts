import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { map } from 'rxjs/operators';

@Injectable()
export class PrixInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    return next.handle().pipe(
      map((data) => {
        if (Array.isArray(data)) {
          return data.map(v => ({
            ...v,
            prix: v.prix + ' DT',
          }));
        }

        if (data?.prix !== undefined) {
          data.prix = data.prix + ' DT';
        }

        return data;
      }),
    );
  }
}
