import { Pokemon } from './pokemon.interface';

describe('Pokemon Interface', () => {
  it('should have correct structure', () => {
    const pokemon: Pokemon = {
      id: 1,
      name: 'bulbasaur',
      sprites: {
        front_default: 'bulbasaur.png'
      },
      types: [
        {
          type: {
            name: 'grass'
          }
        },
        {
          type: {
            name: 'poison'
          }
        }
      ]
      // stats é opcional, pode omitir
    };

    expect(pokemon.id).toBe(1);
    expect(pokemon.name).toBe('bulbasaur');
    expect(pokemon.sprites.front_default).toBe('bulbasaur.png');
    expect(pokemon.types[0].type.name).toBe('grass');
    expect(pokemon.types[1].type.name).toBe('poison');
  });
});
