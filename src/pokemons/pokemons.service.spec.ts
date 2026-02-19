import { Test, TestingModule } from '@nestjs/testing';
import { PokemonsService } from './pokemons.service';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('PokemonsService', () => {
  let service: PokemonsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PokemonsService],
    }).compile();

    service = module.get<PokemonsService>(PokemonsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a pokemon', async () => {
    // Pruebas flexibles
    const data = { name: 'Pikachu', type: 'Electric' };
    const result = await service.create(data);
  });

  it('should throw 400 error if pokemon already exists', async () => {
    const data = { name: 'Pikachu', type: 'Electric'};
    await service.create(data);

    await expect(service.create(data))
    .rejects
    .toThrow(BadRequestException)
  });

  it('should return pokemon if exists', async () => {
    const id: number = 4;
    const result = await service.findOne(id);
    expect(result).toEqual({
      id: 4,
      name: 'charmander',
      type: 'fire',
      hp: 39,
      sprites: [
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/4.png',
      ],
    });
  });

  it('should return 404 error if pokemon does not exist', async () => {
    const id = 400_000;
    await expect(service.findOne(id)).rejects.toThrow(NotFoundException);
  });

  it('should find all pokemons and cache results', async () => {
    // Los DTO se pueden mandar por una instancia de la clase o un objeto
    // si hay un arreglo vacio, no hay manera de saber las properties que el registro regresa
    const pokemons = await service.findAll({ limit: 10, page: 1 });
    expect(pokemons).toBeInstanceOf(Array);
    expect(pokemons.length).toBe(10);
    expect(service.paginatedPokemonsCache.has('10-1')).toBeTruthy();
    expect(service.paginatedPokemonsCache.get('10-1')).toEqual(pokemons);
  });

  it('should check propeties of the pokemon', async () => {
    const id = 4;
    const pokemon = await service.findOne(id);
    expect(pokemon).toHaveProperty('id');
    expect(pokemon).toHaveProperty('name');
    expect(pokemon).toEqual(
      expect.objectContaining({
        id: id,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        hp: expect.any(Number),
      }),
    );
  });

  it('should update pokemon if it exists', async () => {
    const result = await service.create({name: 'Charmander', type: 'Fire', hp: 39});
    const stored = Array.from(service.pokemosCache.values())[0];
    const id = stored.id;

    await service.update(id, {hp:100});
    const updatedPokemon = service.pokemosCache.get(id);

    expect(updatedPokemon).toMatchObject({
      id,
      name: 'Charmander',
      type: 'Fire',
      hp: 100
    })
  })
  it('should remove pokemon', async() => {
      await service.create({name: 'Pikachu', type: 'Electric'});
      const cachedPokemon = Array.from(service.pokemosCache.values())[0]
      const id = cachedPokemon.id;

      const result = await service.remove(id);
      expect(result).toBe('Pokemon Pikachu removed');
    })
});
