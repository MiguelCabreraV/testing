import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PokemonsModule } from './pokemons/pokemons.module';
import { AppModule } from './app.module';

describe('AppModule', () => {
  // algun objeto de configuracion
    let appController: AppController;
    let appService: AppService;
    let pokemonsModule: PokemonsModule;
  // ciclo de vida (inicializacion)
  // hace el testing mas lento pero tener la seguridad pase por un testing
  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    appController = moduleRef.get<AppController>(AppController);
    appService = moduleRef.get<AppService>(AppService);
    pokemonsModule = moduleRef.get<PokemonsModule>(PokemonsModule);
  });

  it('should be defined with proper elements', () => {
    // No es trabajo de este componente de pruebas aseguar que todos los componentes del modulo funcionen
    expect(appController).toBeDefined();
    expect(appService).toBeDefined();
    expect(pokemonsModule).toBeDefined();
  });
});
