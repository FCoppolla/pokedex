import { Component, OnInit } from '@angular/core';
import { PokemonService } from './../pokemon';
import { PokemonListItem, PokemonListResponse } from '../pokemon.interface/pokemon.interface';

@Component({
  selector: 'pokemonlistComponent',
  templateUrl: './pokemon-list.html',
  styleUrls: ['./pokemon-list.scss']
})
export class PokemonListComponent implements OnInit {
  pokemons: PokemonListItem[] = [];
  filteredPokemons: PokemonListItem[] = [];
  loading = true;
  searchTerm = '';

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.loadPokemons();
  }

  loadPokemons(): void {
    this.loading = true;
    this.pokemonService.getPokemons(150).subscribe({
      next: (response: PokemonListResponse) => {
        this.pokemons = response.results;
        this.filteredPokemons = this.pokemons;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar Pokémon:', error);
        this.loading = false;
      }
    });
  }

  filterPokemons(): void {
    if (!this.searchTerm) {
      this.filteredPokemons = this.pokemons;
    } else {
      this.filteredPokemons = this.pokemons.filter(pokemon =>
        pokemon.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  getPokemonId(pokemon: PokemonListItem): number {
    const urlParts = pokemon.url.split('/');
    return parseInt(urlParts[urlParts.length - 2], 10);
  }

  getPokemonImage(id: number): string {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  }
}
