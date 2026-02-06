import { validate } from 'class-validator';
import { CreatePokemonDto } from './create-pokemon.dto';

describe('CreatePokemonDto', () => {
  it('should valid new pokemon', async () => {
    const dto = new CreatePokemonDto();
    dto.name = 'Pikachu';
    dto.type = 'Electric';
    dto.hp = 10;
    dto.sprites = [
      'https://preview.redd.it/pikachu-sprite-i-made-in-computer-class-v0-9dr1tdkytzqe1.png?width=640&crop=smart&auto=webp&s=6942f87fa57b1735a81c0c661a4cb896b604cd21',
    ];
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });
  it('should not valid new pokemon empty name and empty type', async () => {
    const dto = new CreatePokemonDto();
    dto.name = '';
    const errors = await validate(dto);
    const nameErrors = errors.find((e) => e.property === 'name');
    const typeErrors = errors.find((e) => e.property === 'type');

    expect(errors.length).toBeGreaterThanOrEqual(1);
    expect(nameErrors).toBeDefined();
    expect(nameErrors?.constraints).toHaveProperty('isNotEmpty');
    expect(typeErrors?.constraints).toHaveProperty('isString');
  });
});
