import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PokemonListComponent } from './pokemon-list/pokemon-list'; // ✅ Caminho correto (sem subpasta)
import { PokemonDetailComponent } from './pokemon-detail/pokemon-detail'; // ✅ Adicionar import do componente de detalhes

const routes: Routes = [
  { path: '', redirectTo: 'pokemons', pathMatch: 'full' },
  { path: 'pokemons', component: PokemonListComponent },
  { path: 'pokemon/:id', component: PokemonDetailComponent }, // ✅ Rota para detalhes do Pokémon
  { path: '**', redirectTo: 'pokemons' } // ✅ Rota curinga para redirecionamento
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
