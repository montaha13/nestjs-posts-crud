import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { map } from 'rxjs/operators';

@Injectable()
export class PostInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    return next.handle().pipe(
      map((data) => {

        const transform = (post: any) => {
          if (post.status === true) {
            return post;
          }
          return { title: post.title };
        };
        if (Array.isArray(data)) {
          return data.map(transform);
        }
        return transform(data);
      }),
    );
  }
}
