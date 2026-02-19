import { Test, TestingModule } from '@nestjs/testing';
import { PokemonsController } from './pokemons.controller';
import { PokemonsService } from './pokemons.service';
import { PaginationDto } from 'src/shared/dtos/pagination.dto';
import { CreatePokemonDto } from '../dto/create-pokemon.dto';
import { Pokemon } from './entities/pokemon.entity';

const mockPokemons: Pokemon[] = [
  {
    id: 1,
    name: 'bulbasaur',
    type: 'grass',
    hp: 45,
    sprites: [
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/1.png',
    ],
  },
  {
    id: 2,
    name: 'ivysaur',
    type: 'grass',
    hp: 60,
    sprites: [
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png',
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/2.png',
    ],
  },
  {
    id: 3,
    name: 'venusaur',
    type: 'grass',
    hp: 80,
    sprites: [
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png',
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/3.png',
    ],
  },
];

describe('PokemonsController', () => {
  let controller: PokemonsController;
  let service: PokemonsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PokemonsController],
      providers: [PokemonsService],
    }).compile();

    controller = module.get<PokemonsController>(PokemonsController);
    service = module.get<PokemonsService>(PokemonsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should have called the service to create a pokemon', async () => {
    jest
    .spyOn(service, 'create')
    .mockImplementation(() => Promise.resolve(mockPokemons[0]))

    const result = await controller.create()

    expect(service.create).toHaveBeenCalled();
  });

  it('should have called the service with the correct parameters', async () => {
    const dto: PaginationDto = { page: 1, limit: 10 };
    // No es necesario evaluar el servcio, solo que se llame con los parámetros correctos
    jest
      .spyOn(service, 'findAll')
      .mockImplementation(() => Promise.resolve(mockPokemons)); // sirve para simular la implementación del método sin necesidad de ejecutar su lógica real
    const pokemons = await controller.findAll(dto);
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(service.findAll).toHaveBeenCalled();
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(service.findAll).toHaveBeenCalledTimes(1);
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(service.findAll).toHaveBeenCalledWith(dto);
    expect(pokemons).toBe(mockPokemons);
  });
  it('should have called the service with the correct id (findOne)', async () => {
    const id: number = 1;
    jest
      .spyOn(service, 'findOne')
      .mockImplementation(() => Promise.resolve(mockPokemons[0]));
    await controller.findOne(String(id));
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(service.findOne).toHaveBeenCalledWith(id);
  });
  it('should have called the service with the correct id and data (update)', async () => {
    const id = 1;
    const data = { name: 'bulbasaur', type: 'grass' };
    jest
      .spyOn(service, 'update')
      .mockImplementation(() =>
        Promise.resolve(`This action updates a #${id} pokemon`),
      );

    await controller.update(String(id), data);
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(service.update).toHaveBeenCalledWith(+id, data);
  });
  it('should have called the service with the correct id (delete)', async () => {
    const id = 1;
    jest
      .spyOn(service, 'remove')
      .mockImplementation(() =>
        Promise.resolve(`This action removes a #${id} pokemon`),
      );
    await controller.remove(String(id));
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(service.remove).toHaveBeenCalledWith(id);
  });
});
