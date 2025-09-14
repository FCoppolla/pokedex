import { PokemonService } from './../pokemon';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'pokemondetailComponent',
  templateUrl: './pokemon-detail.html',
  styleUrls: ['./pokemon-detail.scss'] // ✅ .css em vez de .scss (a menos que você use SCSS)
})
export class PokemonDetailComponent implements OnInit {
  pokemon: any = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private pokemonService: PokemonService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.loadPokemon(parseInt(id));
      }
    });
  }

  loadPokemon(id: number) {
    this.loading = true;
    this.pokemonService.getPokemonById(id).subscribe({
      next: (pokemon: any) => {
        this.pokemon = pokemon;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading pokemon:', error);
        this.loading = false;
      }
    });
  }

  getPokemonImage(id: number): string {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  }
}
