import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    // Lo que regrese el servicio aqui debe ser indiferente con lo que se tiene en el controlador
    // Confusion en el testing
    return this.appService.getHello();
  }
}
