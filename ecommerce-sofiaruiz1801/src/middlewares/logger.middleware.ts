import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl } = req;

    const date = new Date();
    const actualDate = date.toLocaleDateString();
    const time = date.toLocaleTimeString();

    console.log(
      `Se realizo una peticion del tipo ${method} a la url ${originalUrl} el dia ${actualDate} a las ${time}`,
    );
    next();
  }
}
