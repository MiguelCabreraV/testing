import { Pokemon} from './pokemon.entity';

describe('PokemonEntinty', () => {
  it('should create a Pokemon instance', () => {
    const pokemon = new Pokemon()
    expect(pokemon).toBeInstanceOf(Pokemon);
  })

  it('should hava properties', () => {
    const pokemon = new Pokemon();
    pokemon.id = 1;
    pokemon.name = 'Pikachu'
    pokemon.type = 'Electric'
    pokemon.hp = 10
    pokemon.sprites = ['sprites1.png', 'sprites2.png']

    expect(JSON.stringify(pokemon)).toEqual(
     "{\"id\":1,\"name\":\"Pikachu\",\"type\":\"Electric\",\"hp\":10,\"sprites\":[\"sprites1.png\",\"sprites2.png\"]}"
    )
  })
})
