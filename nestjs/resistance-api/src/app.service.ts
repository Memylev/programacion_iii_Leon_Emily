import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Emily Leon!';
  }

  getHealth(): any {
    return {
      service: 'resistence-api',
      autor:'Emily Leon',
      version: '0.0.1'
    };
  }
}
